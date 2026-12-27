import {collection,doc,setDoc,addDoc,getDoc,getDocs,updateDoc,query,where,serverTimestamp,deleteDoc} from "firebase/firestore";
import {db} from "./firebase";
import {type Country,type Level,type Profile,type Role,type Lesson,type Attempt,type Booking,type ParentLink,type LearningState,emptyLearning} from "./types";
function database(){if(!db)throw new Error("Firebase n’est pas configuré.");return db}
const profileRef=(uid:string)=>doc(database(),"users",uid);
export async function createStudent(uid:string,name:string){
 const ref=profileRef(uid);const existing=await getDoc(ref);
 if(!existing.exists())await setDoc(ref,{name:name.trim().slice(0,80),role:"student",country:"Sénégal",level:"3e",onboarded:false,createdAt:serverTimestamp()});
}
export async function updateProfile(uid:string,values:Pick<Profile,"name"|"country"|"level"|"onboarded">){await updateDoc(profileRef(uid),values)}
export async function loadLessons(country:Country,level:Level):Promise<Lesson[]>{
 const snaps=await getDocs(query(collection(database(),"lessons"),where("country","==",country),where("level","==",level),where("published","==",true)));
 return snaps.docs.map(d=>({id:d.id,...d.data()} as Lesson)).sort((a,b)=>a.title.localeCompare(b.title));
}
export async function loadLearning(uid:string):Promise<LearningState>{
 const d=database();const [state,attempts]=await Promise.all([getDoc(doc(d,"users",uid,"learning","state")),getDocs(collection(d,"users",uid,"attempts"))]);
 const progress=state.exists()?state.data():{};
 return {...emptyLearning,completed:Array.isArray(progress.completed)?progress.completed:[],tasks:Array.isArray(progress.tasks)?progress.tasks:[false,false],attempts:attempts.docs.map(x=>({id:x.id,...x.data()} as Attempt)).sort((a,b)=>stamp(b.createdAt)-stamp(a.createdAt))};
}
function stamp(value:unknown){return typeof value==="object"&&value!==null&&"seconds" in value?Number(value.seconds):0}
export async function writeLearning(uid:string,state:Pick<LearningState,"completed"|"tasks">){await setDoc(doc(database(),"users",uid,"learning","state"),{...state,updatedAt:serverTimestamp()})}
export async function recordAttempt(uid:string,data:Omit<Attempt,"id"|"createdAt">){const ref=await addDoc(collection(database(),"users",uid,"attempts"),{...data,createdAt:serverTimestamp()});return ref.id}
export async function loadBookings(uid:string,role:Role):Promise<Booking[]>{
 const base=collection(database(),"bookings");const request=role==="admin"?base:query(base,where(role==="teacher"?"teacherUid":"studentUid","==",uid));
 const snap=await getDocs(request);return snap.docs.map(d=>({id:d.id,...d.data()} as Booking)).sort((a,b)=>stamp(b.createdAt)-stamp(a.createdAt));
}
export async function requestBooking(uid:string,subjectId:string,slot:string){const ref=await addDoc(collection(database(),"bookings"),{studentUid:uid,subjectId,slot,status:"pending",teacherUid:"",createdAt:serverTimestamp()});return ref.id}
export async function changeBooking(id:string,status:Booking["status"],teacherUid?:string){await updateDoc(doc(database(),"bookings",id),{status,...(teacherUid!==undefined?{teacherUid}:{})})}
export async function staffLessons(uid:string,role:Role):Promise<Lesson[]>{const base=collection(database(),"lessons");const snap=await getDocs(role==="admin"?base:query(base,where("authorUid","==",uid)));return snap.docs.map(d=>({id:d.id,...d.data()} as Lesson)).sort((a,b)=>a.title.localeCompare(b.title))}
export async function saveLesson(uid:string,data:Omit<Lesson,"id"|"authorUid">,existing?:Lesson){const c=collection(database(),"lessons");if(existing){await updateDoc(doc(c,existing.id),data);return existing.id}return (await addDoc(c,{...data,authorUid:uid})).id}
export async function listProfiles():Promise<(Profile&{id:string})[]>{const snap=await getDocs(collection(database(),"users"));return snap.docs.map(x=>({id:x.id,...x.data()} as Profile&{id:string}))}
export async function assignRole(uid:string,role:Role){await updateDoc(profileRef(uid),{role})}
export async function createParentLink(parentUid:string,studentUid:string,childName:string){await setDoc(doc(database(),"parentLinks",parentUid+"_"+studentUid),{parentUid,studentUid,childName})}
export async function listParentLinks(parentUid?:string):Promise<ParentLink[]>{const c=collection(database(),"parentLinks");const r=await getDocs(parentUid?query(c,where("parentUid","==",parentUid)):c);return r.docs.map(x=>({id:x.id,...x.data()} as ParentLink))}
export async function removeParentLink(id:string){await deleteDoc(doc(database(),"parentLinks",id))}
