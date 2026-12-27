import type {ReactNode,CSSProperties} from "react";
import {icons} from "@/lib/icons";
import type {Subject} from "@/lib/types";
export function Icon({name}:{name:string}){return <span className="mi" aria-hidden="true">{icons[name]||"•"}</span>}
export function Logo(){return <div className="brand"><span className="emblem" aria-hidden="true"><span className="cap-top"/><span className="cap-bottom"/><span className="cap-tassel"/><span className="emblem-star">✦</span><span className="book-left"/><span className="book-right"/><span className="book-gold"/></span><div><b>CAP <span>EXCELLENCE</span></b><em>JUNIOR</em></div></div>}
export function SubjectIcon({subject}:{subject:Subject}){return <span className="symbol" style={{"--color":subject.color,"--tint":subject.tint} as CSSProperties}><Icon name={subject.icon}/></span>}
export function Bar({value,color}:{value:number;color?:string}){return <div className="bar" style={{"--color":color||"#4278c8"} as CSSProperties}><span style={{width:Math.max(0,Math.min(value,100))+"%"}}/></div>}
export function Ring({value}:{value:number}){return <div className="ring" style={{"--p":Math.max(0,Math.min(value,100))+"%"} as CSSProperties}><strong>{value}%</strong></div>}
export function Header({title,description}:{title:string;description:string}){return <div className="subhead"><h1>{title}</h1><p className="muted">{description}</p></div>}
export function Card({children,className=""}:{children:ReactNode;className?:string}){return <div className={"card "+className}>{children}</div>}
export function AuthLayout({children}:{children:ReactNode}){return <div className="auth-wrap"><div className="auth-art"><div className="auth-brand"><Logo/><p>Apprendre. Comprendre. Réussir.</p></div><div className="auth-photo"/><div className="auth-curve"/></div><div className="auth-panel"><Logo/>{children}</div></div>}
