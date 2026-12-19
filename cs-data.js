/* Case study content, taken from the Figma case study frames. */
window.CASES = {
ins:{
 slug:'cs-insura360.html',crumb:'Insura360',read:'5 MIN READ',meta:['INSURA360','HEALTH INSURANCE MARKETPLACE','2024'],
 h1:'Helping people choose health cover <em>with confidence.</em>',
 lede:'A Nigerian health insurance marketplace where individuals, families and companies browse, compare and buy HMO plans in one place, with an AI guide that suggests the best fit.',
 ccm:[['THE CHALLENGE','Fewer than 5 million Nigerians have health insurance. People who wanted cover couldn’t tell which plan was right, so they picked blind, or didn’t pick at all.'],['MY CONTRIBUTION','I was the sole designer on this new product: research, flows, the AI recommendation journey, UI and design QA.'],['1 + 2','a best-fit plan and two alternatives, from a short health quiz']],
 hero:{ar:2.343,s:[['ins-0',7.32,4.29,70.12],['ins-1',73.63,3.57,19.05,1]]},
 facts:[['MY ROLE','Sole product designer'],['TEAM','Product & engineering team'],['TIMELINE','2 months'],['PLATFORMS','Web and mobile'],['TOOLS','Figma']],
 video:'insura360-walkthrough.mp4',
 sections:[
  {toc:'The problem',b:[
   {type:'head',eyebrow:'01 · THE PROBLEM',title:'Choosing a plan felt like a lottery.',lede:'Most people picked a plan the way you pick a lottery ticket: quickly, and hoping for the best. Many didn’t pick at all.'},
   {type:'quote',q:'“Fewer than 5 million Nigerians own health insurance, and the people who want it can’t find the right plan.”',cap:'The problem, in one line'},
   {type:'cards',title:'Where people got stuck',items:[['Jargon blocked decisions','Terms like “co-payment” and “secondary care” made people skip plans they didn’t understand.'],['Plans lived on separate pages','Moving between pages meant losing your place and your train of thought.'],['Every HMO said it differently','The same benefit had a different name, limit and format on every plan.']]},
   {type:'cards',title:'Who I designed for',items:[['Individuals and families','Find cover that fits the budget and the people they love.'],['Companies','Cover a whole team without the paperwork.'],['HMOs','Get their plans listed and in front of buyers.']]}]},
  {toc:'The marketplace',b:[
   {type:'head',eyebrow:'02 · THE MARKETPLACE',title:'A supermarket for health plans.',lede:'Buying cover should feel like buying milk: walk the aisle, see every option with its price, pick one up and compare it with the next. Every HMO’s plans sit on one shelf, filterable by budget, hospital and benefit.'},
   {type:'callout',html:'<b>The tradeoff: </b>Every plan is shown with the same fields in the same order, whatever the HMO calls them. Some HMO-specific detail moved one tap away into plan details, so the shelf stays comparable.'},
   {type:'stage',ar:1.703,s:[['ins-2',2.27,8.55,78.41],['ins-3',76.42,10.81,21.31,1]],cap:'<b>Marketplace and comparison. </b>Every HMO’s plans on one shelf, then side by side with the same fields.'}]},
  {toc:'AI guidance',b:[
   {type:'head',eyebrow:'03 · AI GUIDANCE',title:'Help people start, keep them in control.',lede:'A short quiz asks about the things that change what you need, like a pregnancy, dependents or an existing condition. The AI suggests the best-fit plan and two alternatives, and people can still browse everything.'},
   {type:'callout',html:'<b>Why three, not one: </b>A single answer can feel like a sales pitch. A best fit plus two alternatives gives people a starting point and leaves the choice with them.'},
   {type:'stage',ar:1.703,s:[['ins-4',6.72,3.87,86.65]],cap:'<b>AI recommendation. </b>Health questions in; a best-fit plan and two alternatives out.'}]},
  {toc:'Plain language',b:[
   {type:'head',eyebrow:'04 · PLAIN LANGUAGE',title:'Explain the value in plain words.',lede:'Many first-time buyers didn’t know what insurance would actually do for them. Plan terms were rewritten in plain language, and a short education video explains the benefits right where people decide.'},
   {type:'ba',before:'Co-payment applicable on outpatient secondary care.',after:'You pay 20% when you see a specialist.',cap:'<b>Before and after. </b>The same rule, written for the person who has to live with it.'}]},
  {toc:'The product',b:[
   {type:'head',eyebrow:'05 · THE PRODUCT',title:'From “where do I start?” to “I know what I’m getting”.',lede:'The shipped v1: onboarding, AI recommendation, marketplace, comparison and plan details on web, and the same journey on mobile.'},
   {type:'stage',ar:1.65,s:[['ins-5',2.27,9.53,78.41],['ins-6',76.42,12.03,21.31,1]],cap:'<b>The full journey. </b>Desktop and mobile, designed as one product.'}]},
  {toc:'Impact',b:[
   {type:'head',eyebrow:'06 · IMPACT',title:'A new way to buy health cover in Nigeria.',lede:'What shipped in v1.'},
   {type:'tiles',items:[['1 + 2','a best-fit plan and two alternatives from one short quiz'],['3','kinds of buyer: individuals, families and companies'],['2 months','from first research to v1, as the sole designer']]}]},
  {toc:'Reflections',b:[
   {type:'head',eyebrow:'07 · REFLECTIONS',title:'What I’d keep, and what I’d change.'},
   {type:'cards',items:[['What worked','Pairing the AI pick with the full marketplace. People who didn’t know where to start got a starting point; people who did could still browse.'],['What I would change','Plan for measurement from day one, so the next version is shaped by comparison and purchase data, not guesses.'],['What I took away','Good defaults and clear words beat clever features, especially in healthcare.']]}]}],
 next:['ic','KompleteCare — Instant consultation','Seeing a doctor in minutes, and never landing on an empty waiting room.']},

ic:{
 slug:'cs-consultation.html',crumb:'KompleteCare',read:'4 MIN READ',meta:['KOMPLETECARE','TELEMEDICINE','2024'],
 h1:'Never show a patient <em>an empty waiting room.</em>',
 lede:'Instant consultation lets patients see a doctor online within minutes. I redesigned it so patients always have a next step, even when no doctor is online.',
 ccm:[['THE CHALLENGE','Patients opened instant consultation, saw no doctors online, and left. For a feature called “instant”, an empty page defeated the purpose.'],['MY CONTRIBUTION','I was the sole designer: following up on user feedback, then flows, UI and handoff.'],['+20%','more completed consultations after the redesign (a conservative estimate)']],
 hero:{ar:2.343,s:[['ic-0',18.83,4.29,62.42]]},
 facts:[['MY ROLE','Sole product designer'],['TEAM','Product & engineering team'],['TIMELINE','About 1 month'],['PLATFORMS','Web'],['TOOLS','Figma']],
 video:'kompletecare-instant-consultation-walkthrough.mp4',
 sections:[
  {toc:'The problem',b:[
   {type:'head',eyebrow:'01 · THE PROBLEM',title:'“Instant”, with nobody there.',lede:'Research and user feedback showed the same pattern: patients came for a quick consultation, found no doctors online, or doctors who didn’t show up, and dropped off.'},
   {type:'quote',q:'“If no doctor is online, the word ‘instant’ is a broken promise.”',cap:'The problem, in one line'},
   {type:'cards',title:'Where patients dropped off',items:[['No doctors online','The page looked empty, so patients assumed the service didn’t work.'],['Doctors didn’t show up','Patients waited for a consultation and nobody joined.'],['No way to ask for help','In an emergency, there was nothing to press and no one to alert.']]},
   {type:'cards',title:'Who I designed for',items:[['Patients','Want to talk to a doctor now, in a language they’re comfortable with.'],['Doctors','Set when they’re available, and get called in when needed.'],['Hospital admins','Keep online consultations covered without guesswork.']]}]},
  {toc:'Find a doctor',b:[
   {type:'head',eyebrow:'02 · FIND A DOCTOR',title:'Show who’s online, and who’s coming.',lede:'Doctors now set their availability. Patients see who’s online now and who’s coming up next, and can filter by the language they speak: English, Igbo, Yoruba, Hausa or Pidgin.'},
   {type:'callout',html:'<b>The tradeoff: </b>Showing upcoming doctors admits that nobody may be free right now. An honest wait beats an empty page.'},
   {type:'stage',ar:1.703,s:[['ic-1',6.72,3.87,86.65]],cap:'<b>Find a doctor. </b>Online now, coming up next, and language filters.'}]},
  {toc:'The bell',b:[
   {type:'head',eyebrow:'03 · THE BELL',title:'In an emergency, just hit the bell.',lede:'When no doctor is available, the patient can ring a bell. It alerts offline doctors on WhatsApp, by email and with a phone call, so someone can step in.'},
   {type:'callout',html:'<b>Clarity over cleverness: </b>One obvious action and one line of explanation: “In case of emergencies, just hit this bell.” No forms, no menus.'},
   {type:'stage',ar:1.703,s:[['ic-2',6.72,3.87,86.65]],cap:'<b>No doctor available. </b>The bell alerts offline doctors on WhatsApp, email and phone.'}]},
  {toc:'Waiting room',b:[
   {type:'head',eyebrow:'04 · WAITING ROOM',title:'Tell people what’s happening while they wait.',lede:'After the invoice and payment, the waiting room always says what’s next: the doctor is joining in 3 minutes, is finishing another consultation, or we’re finding another doctor.'},
   {type:'ba',before:'No doctors available.',after:'Your doctor is finishing another consultation and will join in about 5 minutes.',cap:'<b>Before and after. </b>A dead end becomes a status the patient can trust.'}]},
  {toc:'The consultation',b:[
   {type:'head',eyebrow:'05 · THE CONSULTATION',title:'From “no doctors” to “your doctor is joining”.',lede:'The full flow: find a doctor, ring the bell if nobody is free, pay, wait with a clear status, then meet the doctor on video.'},
   {type:'stage',ar:1.65,s:[['ic-3',5.21,3.75,89.68]],cap:'<b>The full journey. </b>Eleven screens, no dead ends.'}]},
  {toc:'Impact',b:[
   {type:'head',eyebrow:'06 · IMPACT',title:'20% more completed consultations.',lede:'A next step on every screen, and more patients actually reaching a doctor. Support stopped hearing “I can’t see a doctor.”'},
   {type:'tiles',items:[['+20%','more completed consultations'],['3','alert channels when the bell rings: WhatsApp, email and call'],['4','waiting-room states, so patients always know what’s happening']]}]},
  {toc:'Reflections',b:[
   {type:'head',eyebrow:'07 · REFLECTIONS',title:'What I’d keep, and what I’d change.'},
   {type:'cards',items:[['What worked','Following up on user feedback. The fix came from asking why patients left, not from guessing.'],['What I would change','Track how often the bell is rung and how fast doctors respond, then tune the alert rules from that.'],['What I took away','An empty state is a design decision. In healthcare, it’s often the moment people decide to leave.']]}]}],
 next:['pr','KompleteCare EMR — Hospital pricing & HMO tariff','Helping hospitals price every service, for every card and every HMO.']},

pr:{
 slug:'cs-pricing.html',crumb:'KompleteCare EMR · Pricing',read:'5 MIN READ',meta:['KOMPLETECARE EMR','HOSPITAL PRICING & HMO TARIFF','WEB APP'],
 h1:'Pricing a whole hospital <em>in under 45 minutes.</em>',
 lede:'Nigerian hospitals charge different prices for the same service depending on the patient’s card and their HMO. I redesigned how hospitals set those prices in the KompleteCare EMR.',
 ccm:[['THE CHALLENGE','Hospitals run several card types, each with its own prices, plus a different tariff for every partner HMO. The old flow had room for one price list.'],['MY CONTRIBUTION','I was the sole designer: research with hospitals, information architecture, flows, UI and testing with 4 hospitals.'],['<45 min','for a hospital to price its services with the new flow, from hospital feedback']],
 hero:{ar:2.343,s:[['pr-0',18.83,4.29,62.42]]},
 facts:[['MY ROLE','Sole product designer'],['TEAM','Product & engineering team'],['TIMELINE','About 6 weeks'],['PLATFORMS','Web'],['TOOLS','Figma · ChatGPT']],
 video:'kompletecare-emr-pricing-walkthrough.mp4',
 sections:[
  {toc:'The problem',b:[
   {type:'head',eyebrow:'01 · THE PROBLEM',title:'One price list. Many prices.',lede:'A consultation can cost one amount on a regular card, more on a premium card, and something different again for each HMO. The old pricing screen only had room for one price.'},
   {type:'quote',q:'“This is too much, and it doesn’t even accommodate our different cards.”',cap:'Hospital administrator, seeing the old tariff screen (paraphrased)'},
   {type:'cards',title:'Where hospitals got stuck',items:[['Every card needed its own prices','Hospitals run regular, premium and corporate cards, each priced differently.'],['Services typed one by one','Without bulk upload, admins entered every service by hand.'],['HMOs pay their own rates','An HMO’s tariff often doesn’t match the hospital’s price, and nobody noticed.']]},
   {type:'cards',title:'Who I designed for',items:[['Hospital admins','Set up and maintain prices for every card the hospital runs.'],['Account officers','Need the right price on every bill and claim.'],['Partner HMOs','Need their agreed tariff applied to their members.']]}]},
  {toc:'Hospital cards',b:[
   {type:'head',eyebrow:'02 · HOSPITAL CARDS',title:'A card for every way a patient pays.',lede:'Hospitals create as many cards as they need, each with its own prices. To save time, a new card can duplicate an existing one with a percentage increase, like “Premium = Regular + 20%”.'},
   {type:'callout',html:'<b>The tradeoff: </b>Duplicating with a percentage is fast but blunt. Every duplicated price stays editable, so admins get speed first and precision after.'},
   {type:'stage',ar:1.703,s:[['pr-1',6.72,3.87,86.65]],cap:'<b>Hospital cards. </b>Each card holds its own price list.'}]},
  {toc:'Prices & tariffs',b:[
   {type:'head',eyebrow:'03 · PRICES & TARIFFS',title:'Upload, type or duplicate. Then add your HMOs.',lede:'Big hospitals upload a CSV of every service at once; smaller ones type them in. Then they pick their partner HMOs and apply each one’s tariff, so insured patients are billed the agreed rate.'},
   {type:'callout',html:'<b>Clarity over cleverness: </b>Upload, manual entry and duplicate all end in the same price list, so admins learn one place to check and edit prices.'},
   {type:'stage',ar:1.703,s:[['pr-2',6.72,3.87,86.65]],cap:'<b>Prices and HMO tariffs. </b>Bulk upload, manual entry and partner HMO selection.'}]},
  {toc:'Misaligned tariffs',b:[
   {type:'head',eyebrow:'04 · MISALIGNED TARIFFS',title:'Flag the gap before it becomes a loss.',lede:'If an HMO pays ₦2,000 for a service the hospital prices at ₦2,500, the hospital loses ₦500 every time. The EMR flags these gaps so the hospital can negotiate with the HMO.'},
   {type:'ba',before:'Consultation · HMO tariff ₦2,000. Hospital price ₦2,500. Nothing flagged.',after:'Misaligned tariff: this HMO pays ₦500 less than your price. Review or negotiate.',cap:'<b>Before and after. </b>A silent loss becomes a flag the hospital can act on.'}]},
  {toc:'The product',b:[
   {type:'head',eyebrow:'05 · THE PRODUCT',title:'Every card, every HMO, one place.',lede:'The full flow: create cards, add and update prices, connect HMOs and resolve misaligned tariffs.'},
   {type:'stage',ar:1.65,s:[['pr-3',5.21,3.75,89.68]],cap:'<b>Hospital pricing. </b>Cards, prices and HMO tariffs together.'}]},
  {toc:'Impact',b:[
   {type:'head',eyebrow:'06 · IMPACT',title:'Hospitals finished pricing in under 45 minutes.',lede:'Tested with 4 partner hospitals.'},
   {type:'tiles',items:[['4','hospitals tested the new flow'],['3','ways to add prices: upload, type or duplicate'],['<45 min','to price services, reported by two hospitals']]}]},
  {toc:'Reflections',b:[
   {type:'head',eyebrow:'07 · REFLECTIONS',title:'What I’d keep, and what I’d change.'},
   {type:'cards',items:[['What worked','Testing with real hospitals early. One administrator’s reaction to the old screen became the brief.'],['What I would change','Bring HMOs into testing too, to see how misaligned-tariff flags land on their side of the negotiation.'],['What I took away','Admin tools are judged by time saved. Finishing in 45 minutes is the feature.']]}]}],
 next:['cl','KompleteCare EMR — Getting paid by HMOs','Authorization, claims, bills and reconciliation, so hospitals get paid for every service.']},

cl:{
 slug:'cs-claims.html',crumb:'KompleteCare EMR · Claims',read:'5 MIN READ',meta:['KOMPLETECARE EMR','CLAIMS & BILLING','WEB APP'],
 h1:'Helping hospitals <em>get paid by HMOs.</em>',
 lede:'In Nigeria, hospitals often treat insured patients and never get paid for it. I led the design of authorization, claims, bills and payment reconciliation in the KompleteCare EMR.',
 ccm:[['THE CHALLENGE','Hospitals lost track of what they had done for HMO patients. Without documentation, claims went unfiled or were denied, and HMOs didn’t pay.'],['MY CONTRIBUTION','I was the lead designer: I championed this work, interviewed hospitals, and designed the flows and UI from authorization code to payment reconciliation.'],['200+','hospitals signed up at launch, after clinicians confirmed the problem']],
 hero:{ar:2.343,s:[['cl-0',18.83,4.29,62.42]]},
 facts:[['MY ROLE','Lead product designer'],['TEAM','Product & engineering team'],['TIMELINE','1 Month'],['PLATFORMS','Web'],['TOOLS','Figma']],
 video:'kompletecare-emr-claims-walkthrough.mp4',
 sections:[
  {toc:'The problem',b:[
   {type:'head',eyebrow:'01 · THE PROBLEM',title:'Giving care, losing the money.',lede:'At hospital interviews in Lagos, the same complaint kept coming up: without proper documentation, hospitals lost track of services given to HMO patients, and HMOs didn’t pay. Fraud makes HMOs strict, so every missing detail becomes a denial.'},
   {type:'quote',q:'“We lose track of what we did, so the HMO doesn’t pay.”',cap:'Hospitals at interviews in Lagos (paraphrased)'},
   {type:'cards',title:'Where the money got lost',items:[['No authorization code','Services that needed HMO approval were done without it, so the claim failed.'],['Claims filed one by one','Account officers re-entered the same details for every patient, and things slipped.'],['No idea what was paid','Payments arrived in lump sums with no clear link to the claims they covered.']]},
   {type:'cards',title:'Who I designed for',items:[['Account officers','Or anyone with billing permission: file claims, send bills and track payments.'],['Doctors','Request authorization codes during the encounter.'],['Hospital management','See what each HMO owes across the hospital.']]}]},
  {toc:'Authorization',b:[
   {type:'head',eyebrow:'02 · AUTHORIZATION',title:'Get approval before the service, not after.',lede:'Doctors request an authorization code from the HMO without leaving the encounter. Hospitals can also route requests through an internal reviewer first, set in user management, to catch problems before the HMO does.'},
   {type:'callout',html:'<b>The tradeoff: </b>An internal review slows requests down, so it’s optional. Each hospital chooses between speed and an extra check.'},
   {type:'stage',ar:1.703,s:[['cl-1',6.72,3.87,86.65]],cap:'<b>Requesting an authorization code. </b>From the doctor’s encounter, without leaving the patient’s record.'}]},
  {toc:'Claims',b:[
   {type:'head',eyebrow:'03 · CLAIMS',title:'File claims in bulk. Fix denials inline.',lede:'Approved services flow straight into claims. Account officers file them in bulk, see what’s pending, paid or denied, and fix a denied claim right where the reason is shown.'},
   {type:'callout',html:'<b>Clarity over cleverness: </b>Denial reasons sit on the claim itself, not in a separate report, so fixing and resubmitting is one step.'},
   {type:'stage',ar:1.703,s:[['cl-2',6.72,3.87,86.65]],cap:'<b>Claims hub. </b>Money owed at a glance, bulk filing and inline denial reasons.'}]},
  {toc:'Bills vs claims',b:[
   {type:'head',eyebrow:'04 · BILLS VS CLAIMS',title:'Small services are bills. Big ones are claims.',lede:'Each HMO sets a threshold. Services at or below it, like ₦8,000, go out as bills with no authorization code. Anything that needs a code, like surgery, becomes a claim. The EMR sorts them automatically.'},
   {type:'ba',before:'Every service filed the same way, with or without an authorization code.',after:'₦8,000 and below goes out as a bill. Anything that needs an authorization code becomes a claim.',cap:'<b>Before and after. </b>The EMR applies the HMO’s threshold, so staff don’t have to remember it.'}]},
  {toc:'Reconciliation',b:[
   {type:'head',eyebrow:'05 · RECONCILIATION',title:'Know what every HMO has paid, and what it still owes.',lede:'When an HMO pays, account officers match the payment advice to claims, log resubmissions, and see receivables across every HMO in one view.'},
   {type:'stage',ar:1.65,s:[['cl-3',5.21,3.75,89.68]],cap:'<b>Payment reconciliation. </b>Payment advice, receivables across HMOs and resubmissions.'}]},
  {toc:'Impact',b:[
   {type:'head',eyebrow:'06 · IMPACT',title:'200+ hospitals signed up at launch.',lede:'Clear verification between hospitals and insurers, and a record of every naira owed.'},
   {type:'tiles',items:[['200+','hospitals signed up at launch'],['Bulk','claim filing, instead of one patient at a time'],['Inline','denial reasons, fixed and resubmitted in place']]}]},
  {toc:'Reflections',b:[
   {type:'head',eyebrow:'07 · REFLECTIONS',title:'What I’d keep, and what I’d change.'},
   {type:'cards',items:[['What worked','Starting from hospital interviews. Hearing the cost of missing documentation first-hand made the case for the whole team.'],['What I would change','Design the HMO side alongside the hospital side, so both ends of a claim speak the same language.'],['What I took away','In health finance, documentation is the product. If it isn’t recorded, it isn’t paid.']]}]}],
 next:['ip','KompleteCare EMR — In-patient admission','Beds, care and discharge for admitted patients, insured or paying out of pocket.']},

ip:{
 slug:'cs-inpatient.html',crumb:'KompleteCare EMR · In-patient',read:'5 MIN READ',meta:['KOMPLETECARE EMR','WARD & BED MANAGEMENT','WEB APP'],
 h1:'Every bed, every patient, <em>every shift.</em>',
 lede:'A new ward and bed management module for the KompleteCare EMR: admitting patients, tracking their care across shifts, and getting beds cleaned and ready again.',
 ccm:[['THE CHALLENGE','In many Nigerian hospitals, nobody records how beds are assigned. Nurses can’t see which rooms are free, and a patient’s care gets lost between shifts.'],['MY CONTRIBUTION','I was the sole designer: research on how Nigerian hospitals admit patients, competitor analysis, then flows and UI for doctors, nurses and cleaners.'],['3','roles in one flow: doctors, nurses and cleaners']],
 hero:{ar:2.343,s:[['ip-0',7.32,4.29,70.12],['ip-1',73.63,3.57,19.05,1]]},
 facts:[['MY ROLE','Sole product designer'],['TEAM','Product & engineering team'],['TIMELINE','3 Weeks'],['PLATFORMS','Web, WhatsApp & SMS'],['TOOLS','Figma · ChatGPT']],
 video:'kompletecare-emr-inpatient-walkthrough.mp4',
 sections:[
  {toc:'The problem',b:[
   {type:'head',eyebrow:'01 · THE PROBLEM',title:'Nobody could see the ward.',lede:'There was no documented way of assigning beds. Nurses had no real view of which rooms were free, and a patient’s vital signs lived with whoever was on shift.'},
   {type:'quote',q:'“Which beds are free right now?”',cap:'The question nurses couldn’t answer without walking the ward'},
   {type:'cards',title:'Where care got lost',items:[['No view of the ward','Nobody could see which beds were free, reserved or waiting to be cleaned.'],['Beds for paying patients','Out-of-pocket patients needed a bed held while they paid, with no way to reserve it.'],['Readings lost between shifts','The night nurse’s vital signs didn’t reach the morning nurse.']]},
   {type:'cards',title:'Who I designed for',items:[['Nurses','Assign beds, record vital signs and hand over between shifts.'],['Doctors','Admit patients and know when a patient needs attention.'],['Cleaners','Get told which room to clean, on WhatsApp or SMS.']]}]},
  {toc:'Bed board',b:[
   {type:'head',eyebrow:'02 · BED BOARD',title:'See the whole ward at a glance.',lede:'Doctors and nurses see every ward, bed and service point: free, occupied, reserved or ready to activate. A bed can be reserved while a patient pays, then activated once they do.'},
   {type:'callout',html:'<b>The tradeoff: </b>A reserved bed looks taken to everyone else, even before payment. Holding a bed briefly is better than giving it away twice.'},
   {type:'stage',ar:1.703,s:[['ip-2',6.72,3.87,86.65]],cap:'<b>Bed board. </b>Every bed’s status, with beds ready to activate flagged.'}]},
  {toc:'Admission',b:[
   {type:'head',eyebrow:'03 · ADMISSION',title:'Insured or out of pocket, one admission flow.',lede:'Admission adapts to how the patient pays. HMO patients are matched to beds their plan covers; out-of-pocket patients see the price and can reserve a bed while they pay.'},
   {type:'callout',html:'<b>Clarity over cleverness: </b>Both paths share the same steps. Only the bed options and price details change, so staff learn one flow.'},
   {type:'stage',ar:1.703,s:[['ip-3',6.72,3.87,86.65]],cap:'<b>Admitting a patient. </b>Different bed options for HMO and out-of-pocket patients.'}]},
  {toc:'Vital signs',b:[
   {type:'head',eyebrow:'04 · VITAL SIGNS',title:'Every reading, across every shift.',lede:'Nurses enter vital signs and see each new reading against the previous ones, even when a different nurse took them on the night shift. The trend shows when a reading is rising and when to alert the doctor.'},
   {type:'ba',before:'BP 150/95, written in the night nurse’s notebook.',after:'BP 150/95, rising since the night shift’s last reading. Alert the doctor.',cap:'<b>Before and after. </b>A reading in a notebook becomes a trend the next nurse can see.'}]},
  {toc:'Discharge',b:[
   {type:'head',eyebrow:'05 · DISCHARGE & CLEANING',title:'Discharge, clean, and back in service.',lede:'Out-of-pocket patients can’t be discharged with an unpaid bill; HMO discharges queue a claim automatically. A cleaner then gets the room on WhatsApp or SMS and marks it done.'},
   {type:'stage',ar:1.65,s:[['ip-4',2.27,9.53,78.41],['ip-5',76.42,12.81,21.31,1]],cap:'<b>The full flow. </b>Bed board, admission, care tasks, discharge and cleaning.'}]},
  {toc:'Impact',b:[
   {type:'head',eyebrow:'06 · IMPACT',title:'Every bed accounted for, every shift connected.',lede:'What changed on the ward.'},
   {type:'tiles',items:[['3','roles connected: doctors, nurses and cleaners'],['2','payment paths in one admission flow'],['0','apps for cleaners to install: jobs arrive on WhatsApp or SMS']]}]},
  {toc:'Reflections',b:[
   {type:'head',eyebrow:'07 · REFLECTIONS',title:'What I’d keep, and what I’d change.'},
   {type:'cards',items:[['What worked','Studying how Nigerian hospitals actually admit patients before designing. Bed reservation for paying patients came straight from that.'],['What I would change','Test the vital-sign trends with nurses on real night shifts, to tune when the doctor gets alerted.'],['What I took away','Hospitals run on handovers. Good software makes the handover the easy part.']]}]}],
 next:['ins','Insura360 — Health insurance','Helping people choose health cover with confidence.']}
};
