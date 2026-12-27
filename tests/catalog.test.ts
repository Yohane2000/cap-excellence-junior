import {test} from "node:test";
import assert from "node:assert/strict";
import {demoLessons,quizScore,progressPercent} from "../lib/catalog.ts";
test("Score et correction d’un quiz",()=>{const lesson=demoLessons("Sénégal","3e").find(l=>l.subjectId==="math")!;assert.deepEqual(quizScore(lesson.questions,[1,0,2]),{correct:3,total:3,score:100});assert.equal(quizScore(lesson.questions,[1,1,2]).score,67)});
test("Une leçon ne compte qu’une fois",()=>{const l=demoLessons("Gabon","6e");assert.equal(progressPercent(l,[l[0].id,l[0].id],l[0].subjectId),100);assert.equal(progressPercent([],[]),0)});
