import {liveContent,type Quiz as ApiQuiz,type QuizQuestion} from './api';
export type QuizOption={id:string;text:string};
export type Question={id:string;type:QuizQuestion['type'];prompt:string;image?:string|null;imageAlt?:string|null;options:QuizOption[]};
export type Quiz={slug:string;title:string;category:string;difficulty:string;minutes:number;summary:string;image:string|null;imageAlt:string;version:number;questions:Question[];resources:{label:string;href:string}[]};
const map=(quiz:ApiQuiz):Quiz=>({slug:quiz.slug,title:quiz.title,category:quiz.category,difficulty:quiz.difficulty,minutes:quiz.minutes,summary:quiz.summary,image:quiz.image,imageAlt:quiz.imageAlt,version:quiz.version,resources:[{label:'Explore the learning library',href:'/learning'}],questions:(quiz.questions||[]).map(question=>({id:question.id,type:question.type,prompt:question.prompt,image:question.image,imageAlt:question.imageAlt,options:question.options}))});
export const quizProvider={async list():Promise<Quiz[]>{return (await liveContent.quizzes()).map(map)},async get(slug:string):Promise<Quiz|undefined>{const result=await liveContent.quiz(slug);return result?map(result.data):undefined}};
