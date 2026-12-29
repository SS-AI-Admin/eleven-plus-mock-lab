import {readings} from "./reading-bank.ts";
import {one,type Draft} from "./question-types.ts";
// Each word appears in only one scored mock; near-neighbour distractors make guessing less useful.
const vocabulary: [string,string,string[]][]=[
["reluctant","unwilling",["uncertain","impatient","unprepared","disappointed"]],
["meticulous","extremely careful",["very slow","highly imaginative","easily distracted","unusually precise in speech"]],
["abundant","plentiful",["sufficient","valuable","renewable","scattered"]],
["obscure","difficult to understand",["unpleasant to read","impossible to change","unusually long","rarely used"]],
["resilient","able to recover from difficulty",["unwilling to adapt","able to predict danger","easily damaged","determined to win"]],
["concise","brief but clear",["short and confusing","detailed and accurate","polite and indirect","simple and informal"]],
["vigilant","watchful",["cautious","restless","suspicious","patient"]],
["plausible","believable",["certain","provable","familiar","predictable"]],
["tranquil","peaceful",["empty","isolated","silent","comfortable"]],
["deteriorate","become worse",["become more complex","become smaller","become different","become less visible"]],
["impartial","fair and unbiased",["generous","strict","uninterested","confident"]],
["formidable","impressively difficult",["unnecessarily complicated","slightly unpleasant","impossible to understand","easily defeated"]],
["elusive","difficult to find or catch",["difficult to describe","unpleasant to touch","impossible to recognise","often forgotten"]],
["obsolete","no longer in use",["temporarily unavailable","unpopular","damaged","unfamiliar"]],
["substantial","considerable",["satisfactory","ordinary","essential","permanent"]],
["ambiguous","open to more than one interpretation",["deliberately false","unexpected","overly detailed","difficult to pronounce"]],
["scrutinise","examine closely",["compare briefly","criticise unfairly","describe generally","observe from a distance"]],
["inevitable","unavoidable",["unlikely","unpleasant","unexpected","unimportant"]],
["commend","express approval of",["recommend a change to","explain to","compete with","question"]],
["frugal","careful about spending",["unwilling to share","unable to save","generous with money","interested in luxury"]],
["conspicuous","easily noticed",["unusually coloured","deliberately hidden","widely admired","well designed"]],
["inquisitive","eager to find things out",["eager to succeed","unwilling to answer","quick to complain","easy to persuade"]],
["tentative","not yet certain",["carefully planned","strongly opposed","fully explained","immediately obvious"]],
["pragmatic","concerned with practical results",["concerned with traditions","unconcerned about consequences","interested in ideals only","focused on appearance"]],
["diligent","hard-working and careful",["quick-thinking","unusually talented","highly competitive","strict with others"]],
["imminent","about to happen",["guaranteed to happen eventually","likely to be prevented","already completed","difficult to foresee"]],
["sceptical","inclined to doubt a claim",["certain of a claim","unaware of a claim","ashamed of a claim","excited by a claim"]],
["subtle","not obvious at first",["unimportant","incorrect","unpleasant","invisible"]],
["profound","deep or far-reaching",["detailed","unusual","complicated","familiar"]],
["apprehensive","anxious about what may happen",["sad about what happened","angry at another person","confused by instructions","bored by repetition"]],
["resourceful","good at finding practical solutions",["able to purchase anything","quick to ask for help","careful about spending","skilled at memorising facts"]],
["redundant","no longer needed",["required but unavailable","unpopular but useful","unusual but effective","temporarily broken"]],
["coherent","logically connected and clear",["detailed and long","confidently spoken","strictly accurate","unusually imaginative"]],
["discreet","careful not to draw attention",["unwilling to speak","separated into parts","impossible to detect","afraid of criticism"]],
["articulate","able to express ideas clearly",["able to talk loudly","able to remember words","able to write neatly","able to speak quickly"]],
["persevere","continue despite difficulty",["repeat without understanding","avoid a difficult task","begin with confidence","finish without effort"]],
["sporadic","occurring irregularly",["occurring frequently","occurring continuously","occurring predictably","occurring simultaneously"]],
["eradicate","remove completely",["reduce gradually","replace temporarily","hide from view","repair carefully"]],
["alleviate","make less severe",["make shorter","make more obvious","remove completely in every case","make easier to explain"]],
["facilitate","make an activity easier",["make an activity faster in every case","perform an activity alone","prevent an activity","describe an activity"]],
["succinct","expressed briefly and clearly",["expressed in unusual words","expressed with exaggeration","expressed in great detail","expressed hesitantly"]],
["exemplary","deserving to be used as an example",["too simple to be useful","unusually complicated","likely to be criticised","chosen at random"]],
["conjecture","an opinion based on incomplete evidence",["a proven result","a detailed instruction","a formal promise","a precise measurement"]],
["vindicate","show to have been right",["persuade to change one's mind","accuse of wrongdoing","explain without evidence","make more popular"]],
["indignant","angry at something considered unfair",["worried about being late","embarrassed in public","delighted by praise","confused by a rule"]],
["candid","honest and direct",["careless and rude","formal and distant","quiet and nervous","polite and vague"]],
["concur","agree",["compromise","compete","confirm by experiment","continue"]],
["refute","show that an assertion is false",["repeat an assertion","dislike an assertion","make an assertion shorter","agree with part of an assertion"]],
["ascertain","find out for certain",["guess","announce","question repeatedly","remember"]],
["inadvertent","unintentional",["unexpected","unavoidable","unnoticed","unacceptable"]],
["scrupulous","very careful to do what is right",["strict about trivial things","eager to impress","unwilling to share","afraid of making decisions"]],
["superficial","lacking depth",["too narrow","untrue","unusual","incomplete because of time"]],
["tenacious","persistent and determined",["impatient and quick","careful and cautious","unwilling to learn","confident and talkative"]],
["astute","showing good judgement",["showing great enthusiasm","showing physical strength","showing strong memory","showing great politeness"]],
["equivocal","not expressing a clear position",["expressing a false claim","expressing a firm decision","expressing a complex idea","expressing an unexpected opinion"]],
["consolidate","combine and strengthen",["compare and separate","reduce and discard","measure and record","follow and repeat"]],
["arbitrary","chosen without a consistent reason",["chosen by agreement","chosen carefully","chosen according to rules","chosen after experiment"]],
["acquiesce","accept without protest",["agree with enthusiasm","refuse to consider","propose an alternative","criticise openly"]],
["inference","a conclusion drawn from evidence",["a direct quotation","a random belief","an exact measurement","a published instruction"]],
["disparity","a significant difference",["a close similarity","a missing detail","an unexpected benefit","an accurate estimate"]],
["temperate","moderate",["extreme","unstable","predictable","humid"]],
["provisional","temporary until confirmed",["permanent but disputed","certain but incomplete","unofficial and false","available to everyone"]],
["corroborate","support with additional evidence",["contradict with a question","repeat without checking","announce a decision","estimate a quantity"]],
["disseminate","spread widely",["collect slowly","hide carefully","examine critically","restrict tightly"]],
["incongruous","out of place",["hard to move","easy to recognise","pleasant to admire","unusual but appropriate"]],
["ephemeral","lasting only a short time",["appearing regularly","lasting forever","changing slowly","ending unexpectedly"]],
["assiduous","showing sustained care and effort",["showing brief enthusiasm","showing natural talent","showing unquestioning obedience","showing great speed"]],
["impecunious","having little money",["refusing to share money","spending carefully","earning a large income","borrowing without permission"]],
["ostensibly","apparently or on the surface",["undoubtedly","deliberately","privately","approximately"]],
["parsimonious","excessively unwilling to spend",["generous","indifferent to prices","unable to work","carefully organised"]]
];
const people=["Amina","Leo","Priya","Owen","Ishaan","Maya","Noah","Lina","Hugo","Zara"];
const verbs=[["written","wrote","write"],["drawn","drew","draw"],["taken","took","take"],["chosen","chose","choose"],["given","gave","give"],["spoken","spoke","speak"],["broken","broke","break"],["driven","drove","drive"],["forgotten","forgot","forget"],["begun","began","begin"]];
const verbObjects=["the report","the map","the photograph","the route","the instructions to the visitors","to the curator","the fragile cup","to the station","the appointment","the experiment"];
const spellings=[
["accommodation","acommodation","accomodation","accommadation","accomadation"],["necessary","neccessary","necesary","necessery","neccesary"],["conscientious","consciencious","conscientous","consientious","conscienctious"],["privilege","priviledge","privelege","privalege","privilage"],["occurred","occured","ocurred","ocurrred","occurrred"],["rhythm","rythm","rhythym","rythym","rhythem"],["embarrass","embarass","embarras","embarrase","embarase"],["perseverance","perserverance","perseverence","persevrance","perserverence"],["exaggerate","exagerate","exagerrate","exaggerete","exaggarate"],["maintenance","maintainance","maintenence","maintanance","maintainence"]];
type Technical=[string,string,string[],string];
const agreements:Technical[]=[
["Neither the guide nor the visitors ___ prepared for the delay.","were",["was","is","be","has"],"The nearer subject, visitors, is plural."],
["The collection of rare coins ___ displayed in a locked case.","is",["are","were","have","be"],"The principal subject is the singular noun collection."],
["Each of the instruments ___ a different purpose.","has",["have","are","were","be"],"Each is singular, so it takes has."],
["The pupils who borrowed the books ___ returned them.","have",["has","is","was","be"],"Pupils is plural and have forms the present perfect."],
["A pair of gloves ___ left on the bench yesterday.","was",["were","are","have","be"],"A pair is grammatically singular and the time is past."],
["The two paintings, together with their labels, ___ being restored.","are",["is","has","was","be"],"The subject is two paintings; the intervening phrase does not change agreement."],
["Neither the windows nor the door ___ locked when we arrived.","was",["were","have","are","be"],"The nearer subject door is singular and the sentence is past tense."],
["The amount of rainfall recorded last month ___ unusually high.","was",["were","have","are","be"],"Amount is singular and last month indicates past time."],
["All the evidence ___ to a single explanation.","points",["point","pointing","have pointed","are pointing"],"Evidence is an uncountable singular noun in this context."],
["The number of visitors ___ increased since Tuesday.","has",["have","are","were","be"],"The number is singular; has increased is the present perfect."]
];
const possessives:Technical[]=[
["The coats belong to several girls. Which phrase is correct?","the girls’ coats",["the girl's coats","the girls coats","the girl’s’ coats","the girls’s coats"],"A regular plural ending in s takes an apostrophe after the s."],
["The bicycle belongs to one child. Choose the correct phrase.","the child’s bicycle",["the childs bicycle","the childs’ bicycle","the childrens bicycle","the children’s bicycle"],"A singular owner takes apostrophe-s."],
["The changing room is used by the women’s team. Which phrase marks possession correctly?","the women’s changing room",["the womens’ changing room","the womens changing room","the womans’ changing room","the woman changing room"],"Women is an irregular plural, so add apostrophe-s."],
["The nest belongs to one bird. Which phrase is correct?","the bird’s nest",["the birds’ nest","the birds nest","the bird nest’s","the bird’ nest"],"A singular owner takes apostrophe-s."],
["Which sentence uses the contraction correctly?","It's going to rain later.",["Its going to rain later.","Its' going to rain later.","It' s going to rain later.","Its's going to rain later."],"It's means it is; its without an apostrophe is possessive."],
["Several teachers share one office. Which phrase is correct?","the teachers’ office",["the teacher’s office","the teachers office","the teachers’s office","the teacher office’s"],"The plural possessive apostrophe follows the s."],
["Both books belong to one librarian. Which phrase is correct?","the librarian’s books",["the librarians’ books","the librarians books","the librarian books’","the librarian’ books"],"The owner is singular despite the plural object."],
["Several mice have run through a hole. Which phrase correctly marks their tracks?","the mice’s tracks",["the mice’ tracks","the mices’ tracks","the mouse’s tracks","the mices tracks"],"Mice is an irregular plural without a final s."],
["Which sentence uses a possessive pronoun correctly?","The dog shook its tail.",["The dog shook it’s tail.","The dog shook its’ tail.","The dog shook it tail.","The dog shook its’s tail."],"The possessive determiner its has no apostrophe."],
["The helmets belong to two cyclists. Which phrase is correct?","the cyclists’ helmets",["the cyclist’s helmets","the cyclists helmets","the cyclists’s helmets","the cyclist helmets’"],"Use an apostrophe after the regular plural noun."]
];
const punctuation:Technical[]=[
["Which sentence correctly punctuates the direct speech?",'"Wait here," said Amina, "until the door opens."',['"Wait here", said Amina "until the door opens."','"Wait here," said Amina "until the door opens".','"Wait here" said Amina, "until the door opens."','"Wait here," said Amina, until the door opens."'],"Commas and speech marks separate the reporting clause from the quoted words."],
["Choose the sentence that correctly joins two complete sentences with a semicolon.","The rain had stopped; the paths were still slippery.",["The rain had stopped; although the paths were slippery.","The rain; had stopped, the paths were slippery.","The rain had stopped; and the paths.","The rain had; stopped the paths were slippery."],"A semicolon can join closely related independent clauses."],
["Which sentence uses a colon to introduce a list correctly?","We packed three items: a torch, a map and a flask.",["We packed: three items, a torch, a map and a flask.","We packed three: items a torch, a map and a flask.","We packed three items a torch: a map and a flask.","We: packed three items, a torch, a map and a flask."],"The complete introductory clause ends before the list."],
["Which sentence uses commas correctly around a non-essential phrase?","The bridge, built in 1840, survived the storm.",["The bridge built, in 1840, survived the storm.","The bridge, built in 1840 survived the storm.","The bridge built in 1840, survived the storm.","The bridge, built, in 1840 survived the storm."],"The additional information is enclosed by a matching pair of commas."],
["Which sentence has the punctuation appropriate to a direct question?","Where did Noor find the keys?",["Where did Noor find the keys.","Where Noor found the keys?","Did Noor find the keys.","Where did Noor, find the keys?"],"A direct question ends with a question mark and does not need a comma between its verb and object."],
["Which sentence correctly punctuates a list?","We need bread, milk, apples and rice.",["We need, bread milk, apples and rice.","We need bread milk apples, and rice.","We need bread, milk apples and, rice.","We need bread milk, apples, and rice."],"Commas separate the list items; the final conjunction introduces the last one."],
["Which is the correctly punctuated direct quotation?",'"I finished the report," said Leo.',['"I finished the report", said Leo.','"I finished the report." said Leo.','"I finished the report, said Leo."','I finished the report," said Leo.'],"The comma is inside the speech marks before the reporting clause."],
["Which sentence uses a comma correctly after an introductory clause?","Although the road was flooded, we reached the station.",["Although, the road was flooded we reached the station.","Although the road was, flooded we reached the station.","Although the road was flooded we, reached the station.","Although the road was flooded we reached, the station."],"Separate the introductory subordinate clause from the main clause."],
["Which sentence correctly uses brackets for an aside?","The museum closes at five (except on Fridays).",["The museum (closes at five except on Fridays.","The museum closes at five) except on Fridays.","The museum closes at five (except on Fridays.","The museum closes at five except (on Fridays).)"],"The aside is enclosed by one matching pair of brackets."],
["Which sentence avoids a comma splice between complete clauses?","The lights went out, so we used a torch.",["The lights went out, we used a torch.","The lights, went out so we used a torch.","The lights went out so, we used a torch.","The lights went, out we used a torch."],"A coordinating conjunction properly joins the two independent clauses."]
];
const clarity:Technical[]=[
["Which sentence makes clear that Priya, rather than the visitor, carried the map?","Carrying the map, Priya greeted the visitor.",["When Priya met the visitor, they carried the map.","The visitor greeted Priya carrying it.","The map greeted the visitor and Priya.","They met at the museum with it."],"The opening phrase modifies the immediately following subject."],
["Choose the sentence that makes it clear the blue box, not the red box, was damaged.","The blue box was damaged; the red box was intact.",["The blue box was beside the damaged red box.","The blue and red boxes were damaged.","One of the blue and red boxes was damaged.","The box next to the blue box was damaged."],"Only the first statement explicitly identifies both conditions."],
["Which sentence makes it clear only two pupils brought lunch?","Only two pupils brought lunch.",["Two pupils only brought lunch.","Two pupils brought only lunch.","Only lunch was brought by two pupils.","Two pupils brought lunch only."],"The modifier only belongs immediately before two pupils."],
["Which choice best removes the ambiguity from ‘When Noor spoke to Lina, she was nervous’, if Lina was nervous?","When Noor spoke to Lina, Lina was nervous.",["When Noor spoke to Lina, Noor was nervous.","When she spoke to her, she was nervous.","Noor spoke to Lina nervously.","They were speaking when she was nervous."],"Repeating Lina identifies the intended person."],
["Which sentence clearly says the captain saw the lighthouse rather than the lighthouse seeing the captain?","Looking through binoculars, the captain saw the lighthouse.",["Looking through binoculars, the lighthouse was seen by the captain.","The lighthouse, looking through binoculars, was seen.","Through binoculars, the lighthouse saw the captain.","The captain watched the binoculars beside the lighthouse."],"The opening phrase must modify the captain."],
["Choose the clearest equivalent of ‘We left because of the fact that it was raining’.","We left because it was raining.",["We left despite the rain.","We left after it stopped raining.","We left to make it rain.","We stayed because it was raining."],"Because expresses the reason without unnecessary wording."],
["Which sentence clearly says the teacher gave a book to every pupil?","The teacher gave each pupil a book.",["Each teacher gave a pupil books.","The teacher gave a book to some pupils.","A pupil gave books to each teacher.","The teacher gave every book to one pupil."],"Each pupil identifies individual recipients."],
["Which sentence places the descriptive phrase beside the noun it describes?","The cyclist with a red helmet crossed the bridge.",["The cyclist crossed the bridge with a red helmet.","With a red helmet, the bridge was crossed.","The bridge crossed the cyclist with a red helmet.","The red helmet crossed the cyclist's bridge."],"The phrase with a red helmet directly follows cyclist."],
["Which sentence expresses the same meaning as ‘The path was too steep for the trolley’?","The trolley could not manage the path because it was too steep.",["The trolley made the path steeper.","The trolley could manage every steep path.","The path was too short for the trolley.","The trolley was too steep for the path."],"The slope prevented the trolley from using the path."],
["Which sentence clearly places the event before, not after, the meeting?","Before the meeting began, Zara checked the figures.",["After the meeting began, Zara checked the figures.","While the meeting was taking place, Zara checked the figures.","Zara would check the figures after the meeting.","The meeting began before Zara checked the figures."],"The introductory clause establishes the correct order."]
];
const classes:Technical[]=[
["In ‘The remarkably calm pilot landed safely’, what does remarkably modify?","The adjective calm",["The noun pilot","The verb landed","The adverb safely","The determiner the"],"Remarkably modifies calm and is an adverb."],
["In ‘Although it rained, we continued’, what is the role of although?","Subordinating conjunction",["Adjective","Preposition of place","Noun","Main verb"],"Although introduces a subordinate clause."],
["In ‘The cyclist rode beside the canal’, what part of speech is beside?","Preposition",["Pronoun","Adverb of degree","Adjective","Conjunction"],"Beside introduces a phrase describing location."],
["In ‘The team felt confident’, what part of speech is confident?","Adjective",["Adverb","Preposition","Noun","Conjunction"],"Confident describes the team's state."],
["In ‘She can solve the puzzle’, which word is the modal verb?","can",["she","solve","the","puzzle"],"Can expresses ability and modifies the main verb."],
["In ‘Those maps are ours’, which word is a possessive pronoun?","ours",["those","maps","are","the"],"Ours stands in place of a possessive noun phrase."],
["In ‘The musician performed beautifully’, what is beautifully?","Adverb",["Noun","Adjective","Preposition","Determiner"],"Beautifully describes how the action was performed."],
["In ‘A flock of birds flew overhead’, which word is a collective noun?","flock",["birds","flew","overhead","a"],"Flock names a group."],
["In ‘The very narrow path curved sharply’, which word modifies the adjective narrow?","very",["the","path","curved","sharply"],"Very modifies the degree of narrow."],
["In ‘Their tickets have already arrived’, which word is a possessive determiner?","Their",["tickets","have","already","arrived"],"Their indicates possession before a noun."]
];
export function english(s:number):Draft[]{
 const r=readings[s],p=people[s],v=verbs[s],sp=spellings[s];
 const result:Draft[]=r.items.map(([q,a,w,why],i)=>({...one("English","Comprehension",i===0?2: i===5?5:4,q,a,w,why),reading:true}));
 for(const [word,meaning,wrong] of vocabulary.slice(s*7,s*7+7))result.push(one("English","Vocabulary",s>7?5:4,"Which is closest in meaning to "+word+"?",meaning,wrong,word+" means "+meaning+"."));
 result.push(one("English","Spelling",4,"Which spelling is correct?",sp[0],sp.slice(1),"The correct spelling is "+sp[0]+"."));
 result.push(one("English","Tense",3,`By the time ${p} arrived, the assistant had already ___ ${verbObjects[s]}.`,v[0],[v[1],v[2],"will "+v[2],"was "+v[2]],"Had takes the past participle. Here it is "+v[0]+"."));
 const families:[string,Technical[]][]=[["Agreement",agreements],["Apostrophes",possessives],["Punctuation",punctuation],["Clarity",clarity],["Word classes",classes]];
 for(const [skill,bank] of families){const [q,a,w,why]=bank[s];result.push(one("English",skill,4,q,a,w,why));}
 return result;
}
