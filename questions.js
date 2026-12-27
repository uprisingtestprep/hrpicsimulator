const QUESTIONS = [
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 71-year-old man with prior myocardial infarction, insulin-treated diabetes and creatinine of 1.6 mg/dL is scheduled for open colectomy. What is his Revised Cardiac Risk Index score?",
    "options": {
      "A": "A score of 1, because only the intraperitoneal operation counts in elective cases",
      "B": "A score of 2, counting only the previous infarction together with the insulin-treated diabetes",
      "C": "A score of 3, counting the operation, ischemic heart disease and insulin use",
      "D": "A score of 4, adding a point for any creatinine above the laboratory normal range"
    },
    "answer": "C",
    "explanation": "Intraperitoneal surgery, ischemic heart disease and insulin-treated diabetes each score 1 point, giving 3. A creatinine of 1.6 mg/dL does not score, because the kidney criterion requires a value above 2 mg/dL.",
    "id": 1
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 58-year-old woman taking empagliflozin until yesterday is in the ICU after emergency bowel resection. Glucose is 148 mg/dL, pH 7.22 and anion gap 22. Lactate is normal. What is the most likely cause?",
    "options": {
      "A": "Euglycemic ketoacidosis from the recent oral glucose-lowering drug",
      "B": "Hyperchloremic acidosis from the isotonic saline given during the operation",
      "C": "Early renal tubular acidosis caused by the contrast given before surgery",
      "D": "Respiratory acidosis from residual opioid effect after the general anesthetic"
    },
    "answer": "A",
    "explanation": "A raised anion gap with near-normal glucose and normal lactate after recent empagliflozin points to ketoacidosis, confirmed by measuring beta-hydroxybutyrate. Saline and renal tubular acidosis keep a normal anion gap. Opioid-induced hypoventilation would raise carbon dioxide without producing an anion gap.",
    "id": 2
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "An 83-year-old man needs urgent surgery for a strangulated hernia. His daughter says that last month he needed help shopping and bathing. Which assessment best informs his postoperative risk?",
    "options": {
      "A": "His current appearance in the emergency department, scored while he is in severe pain",
      "B": "A frailty rating of function 2 weeks before illness",
      "C": "His chronological age combined with the ASA class assigned today",
      "D": "A serum albumin level drawn today as a marker of nutritional reserve"
    },
    "answer": "B",
    "explanation": "Frailty rated on function about 2 weeks before the acute illness reflects true reserve and predicts complications and discharge needs. Scoring him while in acute pain overstates frailty. Age alone misses large differences between people of the same age. Albumin mostly reflects illness.",
    "id": 3
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 52-year-old man with a body mass index of 41 has a STOP-Bang score of 6. He returns after ventral hernia repair on patient-controlled hydromorphone. Which plan is safest?",
    "options": {
      "A": "Ward transfer with intermittent vital signs every 8 hours once he speaks clearly",
      "B": "Supplemental oxygen by nasal cannula, titrated to a saturation of 100 percent throughout the night",
      "C": "A nightly benzodiazepine to improve sleep and reduce his total opioid requirement",
      "D": "Continuous oximetry, raised head, airway pressure and opioid-sparing care"
    },
    "answer": "D",
    "explanation": "High-risk sleep apnea with opioid needs calls for continuous monitoring, head elevation, positive airway pressure where surgery permits and multimodal analgesia. Spot checks miss events. Oxygen to 100 percent can hide hypoventilation while carbon dioxide rises. A benzodiazepine deepens airway collapse and respiratory depression.",
    "id": 4
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 66-year-old man with Child-Pugh B cirrhosis is in the ICU after umbilical hernia repair. INR is 1.8, platelets 82,000 per microliter, drains are dry and vital signs are stable. What is the best step?",
    "options": {
      "A": "Transfuse plasma until the international normalized ratio falls below 1.3 tonight",
      "B": "Watch for bleeding and decompensation, leaving the laboratory numbers uncorrected",
      "C": "Give recombinant activated factor VII to prevent a delayed hematoma of the abdominal wound",
      "D": "Transfuse platelets to a count above 150,000 per microliter before morning rounds"
    },
    "answer": "B",
    "explanation": "He is not bleeding, and the INR poorly reflects hemostasis in cirrhosis, so observation for bleeding, ascites leak, encephalopathy and kidney injury is correct. Plasma raises portal pressure. Activated factor VII carries thrombotic risk without an indication.",
    "id": 5
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A patient predicted to be low risk has a laparoscopic case converted to open, loses 2.8 liters of blood and is hypotensive for 40 minutes. How should disposition be decided?",
    "options": {
      "A": "Reassess risk using the intraoperative events and admit to intensive care",
      "B": "Follow the clinic estimate, since preoperative scores already include surgical events",
      "C": "Send to the ward and obtain a hemoglobin level with the morning laboratory draw",
      "D": "Discharge from recovery once the Aldrete score reaches the usual threshold value"
    },
    "answer": "A",
    "explanation": "Large blood loss, conversion and sustained hypotension raise risk of kidney, myocardial and bleeding complications, so risk is recalculated and intensive care chosen. Preoperative estimates cannot include events that had not happened. A morning hemoglobin is too late.",
    "id": 6
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 69-year-old woman with COPD has a baseline PaCO2 of 54 mmHg. After thoracotomy her pH is 7.37, PaCO2 56 mmHg and saturation 90 percent on 2 L oxygen. What is the best action?",
    "options": {
      "A": "Intubate now because the carbon dioxide level is above the normal reference range",
      "B": "Increase oxygen until the saturation is 99 to 100 percent for wound healing",
      "C": "Give a respiratory stimulant infusion and repeat the blood gas in 24 hours",
      "D": "Continue current support, keep saturation at 88 to 92 percent and monitor her closely"
    },
    "answer": "D",
    "explanation": "Her gas is at her chronic baseline with a normal pH and saturation in target, so she needs monitoring, analgesia and lung expansion. Intubation is not indicated. Driving saturation to 100 percent can worsen carbon dioxide retention. A stimulant infusion with a day-long delay has no role here.",
    "id": 7
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 74-year-old man on metoprolol for coronary disease has arrived after open aortic repair. His home dose was taken this morning. Which approach to the beta blocker is most appropriate?",
    "options": {
      "A": "Stop it for the whole admission because any beta blockade causes postoperative stroke",
      "B": "Double the dose tonight to suppress any rise in heart rate from surgical stress",
      "C": "Resume it when hemodynamics allow, holding doses for hypotension or bradycardia",
      "D": "Replace it with a new long-acting agent at a higher dose than before surgery"
    },
    "answer": "C",
    "explanation": "Continuing an established beta blocker avoids rebound tachycardia, with doses held when pressure or rate is low. Stopping it for the admission risks withdrawal and ischemia. Doubling the dose can cause hypotension and can mask bleeding. A higher-dose new agent invites hypotension.",
    "id": 8
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 34-year-old woman at 30 weeks of gestation is in the ICU after appendectomy for perforation. PaCO2 is 41 mmHg and she is drowsy. How should this value be interpreted?",
    "options": {
      "A": "It is normal for pregnancy and needs no change in her opioid or oxygen plan",
      "B": "It reflects hypoventilation, because the usual level in pregnancy is near 30 mmHg",
      "C": "It indicates hyperventilation from pain and calls for a larger dose of opioid",
      "D": "It proves pulmonary embolism and calls for immediate full-dose anticoagulation"
    },
    "answer": "B",
    "explanation": "Pregnancy normally lowers PaCO2 to about 30 mmHg, so 41 mmHg with drowsiness signals hypoventilation and a need to review opioids, airway and position. Calling it normal applies nonpregnant ranges. Hyperventilation would lower the value. Embolism cannot be proved by this value.",
    "id": 9
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A resident reports that a frail patient has a predicted 30-day mortality of 25 percent and suggests no surgery or intensive care. What is the best response?",
    "options": {
      "A": "Agree, since any predicted mortality above 20 percent rules out an operation",
      "B": "Ignore the estimate, because population scores have no role in individual care",
      "C": "Defer the discussion until a full cardiac and pulmonary workup is complete",
      "D": "Use it to guide a discussion of goals, options and likely function with family"
    },
    "answer": "D",
    "explanation": "A score informs shared decisions about options, acceptable outcomes and time-limited treatment. No mortality cutoff automatically excludes surgery. Hunting for a better number distorts consent.",
    "id": 10
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 64-year-old woman arrives from a perforated ulcer repair with a pressure of 72/38 mmHg while the anesthesiologist is beginning a detailed account of her history. What should happen next?",
    "options": {
      "A": "Finish the full structured report before touching the patient to avoid losing information",
      "B": "Treat the hypotension now after a brief critical summary, then complete the full report",
      "C": "Give a 1 liter fluid bolus and continue the full report uninterrupted",
      "D": "Order a computed tomography scan of the abdomen before changing any infusion"
    },
    "answer": "B",
    "explanation": "An unstable arrival is resuscitated first, with a short statement of the threats, and the full report follows. Completing the history first delays treatment. Sending the team away loses the people who know the case. Moving a hypotensive patient to imaging before stabilization is unsafe.",
    "id": 11
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A man who is 70 inches tall and weighs 128 kg returns intubated after colectomy. Which initial tidal volume best fits lung-protective ventilation?",
    "options": {
      "A": "About 900 mL, based on 7 mL/kg of his measured body weight today",
      "B": "About 770 mL, based on 6 mL/kg of his measured body weight today",
      "C": "About 250 mL, based on a fixed low volume used for obese patients",
      "D": "About 450 mL, based on 6 mL/kg of his predicted body weight"
    },
    "answer": "D",
    "explanation": "Predicted body weight for his height is 73 kg, so 6 mL/kg is about 440 mL, because lung size follows height. Using measured weight at 7 or 6 mL/kg overdistends the lungs. A fixed 250 mL volume risks severe hypercapnia and atelectasis.",
    "id": 12
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "During OR to ICU handover after aortic surgery, the surgeon says, \"Watch the drains.\" Which response from the receiving clinician is best?",
    "options": {
      "A": "Ask for a specific output limit and state it back to the surgeon",
      "B": "Accept the instruction and let each nurse judge what output seems high",
      "C": "Plan to check the drain totals together at the morning surgical round",
      "D": "Apply the unit's standard drain limit without discussing it further"
    },
    "answer": "A",
    "explanation": "A numeric trigger confirmed by read-back gives the nurse a clear action. Leaving the threshold to individual judgment produces delay and variation. Reviewing totals in the morning misses overnight bleeding. The drain limit is a surgical decision and should be settled with the surgeon present.",
    "id": 13
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A patient with Parkinson disease returns after hip repair and is nil by mouth. What medication issue must the handover address?",
    "options": {
      "A": "Levodopa can safely be stopped for several days while the gut recovers",
      "B": "Haloperidol should be scheduled to prevent tremor and postoperative agitation",
      "C": "Levodopa timing must be maintained, using a feeding tube or an alternative route",
      "D": "Metoclopramide should replace levodopa until oral intake fully resumes"
    },
    "answer": "C",
    "explanation": "Interrupting levodopa causes rigidity, aspiration risk and a dangerous withdrawal syndrome, so doses continue by tube or an alternative agent chosen with neurology. Stopping it for days is unsafe. Haloperidol and metoclopramide block dopamine and worsen the disease.",
    "id": 14
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "Ten minutes after arrival from laparotomy, a ventilated patient has reduced breath sounds on the left and saturation of 88 percent. The tube is 27 cm at the teeth. What is most likely?",
    "options": {
      "A": "Acute pulmonary embolism from a clot formed during the long operation",
      "B": "Right main bronchus intubation after the tracheal tube migrated deeper during transfer",
      "C": "Large left pleural effusion from fluid given during the surgical procedure",
      "D": "Bronchospasm from an allergic reaction to the last antibiotic dose given"
    },
    "answer": "B",
    "explanation": "A deep tube with loss of left-sided breath sounds after movement points to right main bronchus placement; withdraw it and reassess, confirming with imaging. Embolism does not usually abolish breath sounds on one side. A large effusion would develop more slowly. Bronchospasm affects both lungs.",
    "id": 15
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A patient's norepinephrine pump was paused for transport and the report does not mention vasopressors. His pressure falls on arrival. Which habit would best have prevented this?",
    "options": {
      "A": "Measuring cuff pressure every 30 minutes during the first postoperative day",
      "B": "Giving a routine 1 liter fluid bolus to every patient before transport",
      "C": "Stopping all infusions before transfer so that lines do not tangle",
      "D": "Tracing every line and reconciling each infusion with the pump and report"
    },
    "answer": "D",
    "explanation": "Reconciling infusions from bag to patient against the report catches paused or missing drugs. Half-hourly cuff checks detect the problem late. A routine bolus does not replace a vasoactive drug and may overload. Stopping all infusions for transport creates the very hazard described.",
    "id": 16
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 29-year-old woman at 27 weeks of gestation arrives after emergency cholecystectomy. Which addition to the arrival assessment is most appropriate?",
    "options": {
      "A": "Arrange fetal heart assessment with obstetrics and tilt her toward the left",
      "B": "Keep her flat and supine to protect the abdominal wound from tension",
      "C": "Defer any fetal assessment until she is discharged from the intensive care unit",
      "D": "Withhold all opioid analgesia because of the possible effect on the fetus"
    },
    "answer": "A",
    "explanation": "Left tilt relieves compression of the vena cava, and fetal assessment arranged with obstetrics is part of postoperative care at this gestation. Lying flat lowers venous return. Delaying assessment misses distress or preterm labor. Untreated pain is harmful, and opioids can be used carefully.",
    "id": 17
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A nurse says quietly that the chest drain canister is filling quickly while the physicians are still discussing antibiotics. What team behavior is best?",
    "options": {
      "A": "Ask the nurse to record the volume and raise it after the report ends",
      "B": "Continue the discussion, since bleeding concerns belong to the surgeon later",
      "C": "Pause the report, inspect the drain and measure the output against time",
      "D": "Clamp the chest drain to stop further loss until the report is complete"
    },
    "answer": "C",
    "explanation": "Any team member's concern about bleeding warrants an immediate pause and assessment. Recording it for later delays action. Leaving it for another time ignores a live threat. Clamping a chest drain can cause tamponade or tension pneumothorax and hides the loss.",
    "id": 18
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A patient had a do-not-resuscitate order that was suspended for surgery. He now arrives in the ICU stable. What should the handover establish?",
    "options": {
      "A": "That the order is permanently cancelled because he consented to an operation",
      "B": "Exactly when the order resumes, as confirmed with the patient or surrogate and team",
      "C": "That the night resident will decide the code status if an arrest occurs",
      "D": "That full treatment continues for 30 days regardless of the earlier order"
    },
    "answer": "B",
    "explanation": "Suspension for surgery is usually temporary, and the timing of reinstatement should be agreed and documented. Consent to surgery does not cancel a standing wish. Leaving it to a night resident during an arrest is unsafe. No fixed 30-day rule overrides the patient's choice.",
    "id": 19
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "After a damage control laparotomy, the report states that the abdomen is packed and bowel is in discontinuity. Which order is inappropriate for the first night?",
    "options": {
      "A": "Active warming with forced air and warmed blood products as required",
      "B": "Serial measurement of calcium, fibrinogen, lactate and hemoglobin levels",
      "C": "Recording negative pressure dressing output each hour with a stated limit",
      "D": "Starting trophic tube feeding at a low rate before surgical review"
    },
    "answer": "D",
    "explanation": "With bowel in discontinuity, nothing goes into the gut without the surgeon's approval, so early feeding is the unsafe order. Warming, serial calcium and coagulation measurements, and hourly dressing output with limits are all core parts of damage control resuscitation.",
    "id": 20
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "Forty minutes after a laparoscopic sleeve gastrectomy, a woman with a body mass index of 46 opens her eyes but has a weak cough and snoring breathing. Her train-of-four ratio is 0.6 after rocuronium. What is best?",
    "options": {
      "A": "Give naloxone 0.4 mg intravenously and coach her to take deeper breaths every minute thereafter",
      "B": "Extubate to nasal cannula, since eye opening shows recovery of muscle strength",
      "C": "Give sugammadex and keep the airway supported and protected until the ratio reaches 0.9",
      "D": "Give neostigmine alone at 10 mg, then repeat until the twitch looks full"
    },
    "answer": "C",
    "explanation": "A ratio of 0.6 means residual rocuronium block, which sugammadex reverses quickly; support the airway until the ratio is 0.9 or higher. Naloxone treats opioid effect, not paralysis. Eye opening does not show pharyngeal strength. Neostigmine 10 mg exceeds the usual maximum and omits an anticholinergic.",
    "id": 21
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "An 82-year-old man with an estimated clearance of 20 mL/min is sleepy, with a respiratory rate of 7 and pinpoint pupils, 2 hours after morphine for hip surgery. What is the best next action?",
    "options": {
      "A": "Support breathing and titrate naloxone 40 mcg doses, watching for return of sedation",
      "B": "Give naloxone 2 mg at once to restore complete wakefulness before the next check",
      "C": "Give flumazenil 1 mg, since older patients are most often sedated by benzodiazepines",
      "D": "Observe for another hour, because saturation is 97 percent on supplemental oxygen"
    },
    "answer": "A",
    "explanation": "Small titrated naloxone with airway support treats opioid depression while avoiding withdrawal and hypertensive surges, and morphine metabolites accumulate in kidney disease so sedation can recur. A 2 mg bolus risks pulmonary edema. Flumazenil addresses a different drug. Saturation on oxygen can stay normal while carbon dioxide climbs.",
    "id": 22
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "Two hours after appendectomy under sevoflurane and succinylcholine, a young man has rising end-tidal carbon dioxide, rigid jaw, heart rate 140 and temperature 39.2 degrees Celsius. What should be given first?",
    "options": {
      "A": "Acetaminophen 1 g intravenously, cooling blankets, fluids and a repeat core temperature in 1 hour",
      "B": "Dantrolene 2.5 mg/kg intravenously now, with hyperventilation, 100 percent oxygen and active cooling",
      "C": "Verapamil intravenously to slow the heart rate before any other drug is chosen",
      "D": "Broad-spectrum antibiotics, blood cultures and fluids, with a full reassessment at the next round"
    },
    "answer": "B",
    "explanation": "Rigidity, rising carbon dioxide and fever after triggering agents indicate malignant hyperthermia, which needs dantrolene, ventilation and cooling immediately. Acetaminophen does not stop muscle calcium release. Verapamil with dantrolene risks hyperkalemia and collapse. Treating only for infection wastes time.",
    "id": 23
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "After a 6-hour open aortic repair, a man arrives at 34.8 degrees Celsius with oozing from line sites. Prothrombin time run at 37 degrees is nearly normal. What best explains this?",
    "options": {
      "A": "A laboratory error that should be ignored until a second sample is drawn tomorrow",
      "B": "Heparin excess, which should be assumed and reversed with a large protamine dose",
      "C": "Liver failure from aortic clamping, which needs plasma transfusion at once",
      "D": "Cold impairs platelet and clotting enzyme function, so warm him actively and then reassess him"
    },
    "answer": "D",
    "explanation": "Tests run at 37 degrees hide the cold-related clotting defect, so active warming is the key step along with checking calcium, platelets and fibrinogen. Calling it an error delays care. Protamine without evidence of heparin can harm. Liver failure is not supported by these data.",
    "id": 24
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A man is shivering hard 30 minutes after emerging from colon surgery. He has coronary disease and a temperature of 35.2 degrees Celsius. What is the best approach?",
    "options": {
      "A": "Apply forced-air warming and give a small titrated dose of meperidine if safe",
      "B": "Give a small dose of midazolam to stop the movements and defer warming",
      "C": "Apply ice packs to the groin and axillae to reset the thermoregulatory center",
      "D": "Withhold treatment, because shivering is harmless and resolves by itself"
    },
    "answer": "A",
    "explanation": "Warming the skin plus low-dose meperidine reduces shivering and its oxygen cost, which matters with coronary disease. Paralysis without sedation causes awareness and is unacceptable. Cooling worsens hypothermia. Shivering raises oxygen demand and can precipitate ischemia, so it is not harmless.",
    "id": 25
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A 58-year-old does not wake 90 minutes after carotid endarterectomy. Glucose, temperature and blood gas are normal and train-of-four is 1.0. The right arm does not move. What next?",
    "options": {
      "A": "Wait 4 more hours for residual anesthetic agents to be cleared completely",
      "B": "Give flumazenil and naloxone together and reassess at the end of the shift",
      "C": "Obtain urgent head computed tomography with angiography and call the surgeon",
      "D": "Start a propofol infusion so that restlessness cannot injure the fresh neck wound overnight"
    },
    "answer": "C",
    "explanation": "A focal deficit after carotid surgery suggests thrombosis or embolism, which is time dependent and needs immediate imaging and surgical contact. Waiting for drugs ignores the lateralizing sign. Reversal agents do not explain a single weak limb. Sedation hides the examination.",
    "id": 26
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient with long-term lorazepam use is very drowsy after a midazolam infusion for surgery, breathing adequately with support. Which statement about flumazenil is correct?",
    "options": {
      "A": "It is the preferred first treatment because it has no meaningful risk",
      "B": "It can provoke withdrawal seizures, so supportive care alone is usually preferred",
      "C": "It reverses opioid sedation as well, so it can replace naloxone here",
      "D": "It lasts longer than midazolam, so sedation cannot return after a dose"
    },
    "answer": "B",
    "explanation": "In chronic benzodiazepine users flumazenil can precipitate seizures, so airway support and time are safer. It is not free of risk. It has no action on opioid receptors. Its duration is short, often shorter than midazolam, so resedation is possible.",
    "id": 27
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "After spine surgery in the prone position, a patient reports loss of vision in both eyes on waking. Which action is most appropriate?",
    "options": {
      "A": "Explain that blurred vision from eye ointment clears within a day or two",
      "B": "Apply lubricating drops and schedule an outpatient eye clinic appointment",
      "C": "Start a topical antibiotic and patch for a presumed corneal abrasion from the drapes",
      "D": "Request immediate ophthalmology review and check blood pressure and hemoglobin"
    },
    "answer": "D",
    "explanation": "Visual loss after prone spine surgery may be ischemic optic neuropathy or retinal artery occlusion, an emergency that needs urgent specialist review and correction of hypotension or anemia. Ointment blur is not complete loss. Outpatient follow-up is too slow. A corneal abrasion causes pain and redness, not bilateral blindness.",
    "id": 28
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient taking linezolid and an antidepressant received fentanyl and ondansetron. He is agitated, sweating, febrile and has inducible ankle clonus. What is the most likely diagnosis?",
    "options": {
      "A": "Serotonin syndrome, treated by stopping agents and giving benzodiazepines",
      "B": "Malignant hyperthermia, treated with dantrolene despite no anesthetic trigger",
      "C": "Neuroleptic malignant syndrome, expected to appear within a few minutes",
      "D": "Anticholinergic toxicity, which typically causes dry skin and no clonus"
    },
    "answer": "A",
    "explanation": "Clonus, hyperreflexia, sweating and agitation after serotonergic drugs define serotonin syndrome. Malignant hyperthermia needs a volatile agent or succinylcholine and shows rigidity and rising carbon dioxide. Neuroleptic malignant syndrome evolves over days with antipsychotics. Anticholinergic toxicity gives dry skin without clonus.",
    "id": 29
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A ventilated patient becomes agitated as anesthesia wears off and tries to reach for the tube. Saturation falls to 86 percent. What should be done first?",
    "options": {
      "A": "Give a bolus of propofol to sedate deeply before looking for a cause",
      "B": "Apply wrist restraints and leave the ventilator settings unchanged for now",
      "C": "Check the tube, breath sounds and oxygenation before giving any sedation",
      "D": "Give haloperidol 5 mg and repeat every 10 minutes until the patient is calm"
    },
    "answer": "C",
    "explanation": "Hypoxemia is a cause of agitation, so tube position, patency, secretions and lungs are checked and oxygen increased before sedation. Propofol first can hide a failing airway. Restraints alone do not address hypoxemia. Repeated haloperidol treats behavior and ignores the emergency.",
    "id": 30
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "A man 3 hours after colectomy has a pressure of 92/50 mmHg on the monitor but 128/64 by a well-fitted cuff. The arterial trace is rounded, with no oscillation after flushing. What explains this?",
    "options": {
      "A": "An underdamped system that exaggerates the systolic value of the arterial trace",
      "B": "A transducer placed far below the heart, which reduces every pressure measured",
      "C": "An overdamped system from bubbles, clot or a kink in the arterial tubing",
      "D": "True hypotension that the cuff cannot detect in a patient after abdominal surgery"
    },
    "answer": "C",
    "explanation": "A rounded trace with no oscillation is overdamping, which lowers measured systolic pressure; check for air, clot and kinks. Underdamping produces ringing and a falsely high systolic value. A low transducer raises readings. Here the cuff and waveform together show artifact, not true hypotension.",
    "id": 31
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "A ventilated patient after pancreatic surgery is in atrial fibrillation and breathing spontaneously. MAP is 58 mmHg. How should fluid responsiveness best be tested?",
    "options": {
      "A": "Passive leg raise with measurement of stroke volume before and soon after",
      "B": "Pulse pressure variation read from the monitor during several irregular breaths",
      "C": "A single central venous pressure reading compared with the normal range",
      "D": "Inferior vena cava diameter alone, measured once during a quiet breath"
    },
    "answer": "A",
    "explanation": "A leg raise with stroke volume measurement remains valid with arrhythmia and spontaneous breathing. Pulse pressure variation requires regular rhythm and passive ventilation. A single central venous pressure does not predict response. Vena cava diameter is unreliable during spontaneous effort.",
    "id": 32
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "A woman 2 days after hip replacement becomes hypotensive. Ultrasound shows a large right ventricle, flattened septum, normal lung sliding with A lines and a noncompressible femoral vein. What is most likely?",
    "options": {
      "A": "Hemorrhage into the surgical site with a small and underfilled left ventricle",
      "B": "Acute pulmonary embolism causing pressure overload of the right ventricle",
      "C": "Septic shock from aspiration pneumonia with diffuse bilateral lung involvement",
      "D": "Cardiogenic pulmonary edema from a large left ventricular myocardial infarction"
    },
    "answer": "B",
    "explanation": "Right ventricular dilation, septal flattening, clear lungs and leg vein clot point to pulmonary embolism. Hemorrhage gives a small hyperdynamic heart without a dilated right side. Pneumonia would show consolidation or B lines. Left ventricular failure causes bilateral B lines and poor left ventricular function.",
    "id": 33
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "A transducer is found 20 cm below the phlebostatic axis in a patient on norepinephrine. The displayed MAP is 70 mmHg. What is the approximate true MAP?",
    "options": {
      "A": "About 85 mmHg, because a low transducer makes the reading falsely low",
      "B": "About 70 mmHg, because mean pressure does not depend on transducer height",
      "C": "About 63 mmHg, because the error is half of what each 10 cm produces",
      "D": "About 55 mmHg, because a low transducer adds roughly 15 mmHg to it"
    },
    "answer": "D",
    "explanation": "Each 10 cm below the heart adds about 7.4 mmHg, so 20 cm adds about 15 mmHg and the true value is near 55 mmHg. A low transducer raises rather than lowers readings. Height affects mean pressure as much as systolic. Halving the correction underestimates the error.",
    "id": 34
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "After coronary bypass surgery, a patient's CVP rises from 9 to 19 mmHg, pressure falls and chest tube output stops abruptly. Transthoracic windows are poor. What is the priority?",
    "options": {
      "A": "Call the cardiac surgeon and obtain urgent transesophageal imaging or reexploration",
      "B": "Give repeated 500 mL boluses until the central venous pressure reaches 25 mmHg",
      "C": "Start a beta blocker infusion to slow the heart and improve diastolic ventricular filling",
      "D": "Repeat a chest radiograph in the morning and continue hourly drain observation"
    },
    "answer": "A",
    "explanation": "Rising filling pressure, hypotension and sudden loss of drainage suggest tamponade from clot, which needs the surgeon and definitive imaging or reopening now. Large boluses only buy brief time. A beta blocker removes compensatory tachycardia. Waiting until morning risks arrest.",
    "id": 35
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "A patient on volume-controlled ventilation at 6 mL/kg has a pulse pressure variation of 8 percent and is hypotensive. What does this number mean here?",
    "options": {
      "A": "It proves that the patient will not respond to fluid and needs no further testing",
      "B": "It is unreliable at this low tidal volume, so another test should be used",
      "C": "It shows right ventricular failure and calls for immediate inhaled nitric oxide",
      "D": "It indicates hypovolemia and calls for a rapid 2 liter crystalloid infusion"
    },
    "answer": "B",
    "explanation": "Variation is validated at tidal volumes of at least 8 mL/kg; a low value at 6 mL/kg can be a false negative, so use a leg raise, occlusion test or small challenge. It neither proves unresponsiveness nor diagnoses ventricular failure. A low value does not indicate hypovolemia.",
    "id": 36
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "A lung scan in a ventilated patient shows no sliding on the left just after central line placement. Which finding would confirm pneumothorax?",
    "options": {
      "A": "Several vertical B lines arising from the pleural line on the left side",
      "B": "A dark fluid collection above the diaphragm with floating collapsed lung",
      "C": "Lung sliding present on the right side with horizontal A lines only",
      "D": "A lung point where sliding lung meets motionless pleura during breathing"
    },
    "answer": "D",
    "explanation": "The lung point is highly specific for pneumothorax. B lines show that pleura are touching at that spot and rule it out there. An effusion is a different finding. Normal right-sided sliding does not confirm anything about the left.",
    "id": 37
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "A patient after massive abdominal resuscitation has rising airway pressures, oliguria and a tense abdomen. Bladder pressure is 24 mmHg. What is the best next action?",
    "options": {
      "A": "Give furosemide 80 mg and repeat the bladder pressure the following morning",
      "B": "Increase fluids aggressively, since oliguria shows that the kidneys are dry",
      "C": "Call the surgeon for suspected abdominal compartment syndrome and begin reduction measures",
      "D": "Raise the head of the bed steeply and continue the current plan overnight"
    },
    "answer": "C",
    "explanation": "Pressure above 20 mmHg with new organ dysfunction defines compartment syndrome, which needs surgical review and measures such as decompression of the gut, sedation, fluid restraint or laparotomy. A diuretic alone delays care. More fluid worsens pressure. Steep head elevation raises measured abdominal pressure.",
    "id": 38
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "An obese patient with a small cuff has a reading of 172/96 mmHg but looks comfortable. What should the clinician do first?",
    "options": {
      "A": "Start an intravenous antihypertensive infusion to reach a systolic of 120",
      "B": "Repeat the measurement with a correctly sized cuff before even starting any treatment",
      "C": "Give intravenous opioid, since hypertension after surgery usually means pain",
      "D": "Document the value and recheck it after the morning round is finished"
    },
    "answer": "B",
    "explanation": "A cuff too small overestimates pressure, so remeasure correctly before acting. Starting an infusion on an artifact can cause hypotension. Opioids for an unverified reading may depress breathing. Delaying the check leaves a possible real problem unexamined.",
    "id": 39
  },
  {
    "domain": "cardiovascular",
    "chapter": 4,
    "question": "A septic patient has a ScvO2 of 82 percent, lactate 5 mmol/L and mottled knees. How should the saturation be interpreted?",
    "options": {
      "A": "It rules out inadequate tissue perfusion, so no further resuscitation is needed",
      "B": "It shows that the sample came from a pulmonary artery and is invalid",
      "C": "It indicates severe anemia and calls for immediate red cell transfusion",
      "D": "It can be high when tissues extract oxygen poorly, so shock may well persist"
    },
    "answer": "D",
    "explanation": "Impaired extraction and shunting in sepsis can raise venous saturation despite ongoing shock, so clinical signs and lactate guide care. A high value does not exclude hypoperfusion. It does not prove the sampling site was wrong. Anemia would tend to lower the saturation.",
    "id": 40
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A 76-year-old woman weighing 60 kg cannot yet drink after a small bowel resection. She has no abnormal losses and is well filled. Which daily maintenance plan is most appropriate?",
    "options": {
      "A": "About 3 liters of 0.9 percent saline daily with added potassium every bag",
      "B": "About 3 liters of 5 percent dextrose daily to avoid any sodium overload",
      "C": "About 1.2 to 1.5 liters daily with modest sodium, potassium and glucose, reviewed each morning",
      "D": "About 500 mL of albumin daily, since surgery lowers oncotic pressure for days"
    },
    "answer": "C",
    "explanation": "Older patients need about 20 to 25 mL/kg daily with modest electrolytes and glucose. Three liters of saline gives excess salt, chloride and water. Three liters of dextrose invites dangerous hyponatremia. Albumin supplies no daily water or potassium needs and has no role as maintenance.",
    "id": 41
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "After a pancreatic resection, a patient has received 8 liters of 0.9 percent saline. pH is 7.29, bicarbonate 18 mmol/L, chloride 116 mmol/L and lactate normal. What is the best change?",
    "options": {
      "A": "Switch further crystalloid to a balanced solution and limit total volume",
      "B": "Give a sodium bicarbonate infusion and continue saline at the same rate",
      "C": "Start antibiotics and image the abdomen for a presumed ischemic bowel",
      "D": "Change to hydroxyethyl starch, which carries less chloride for each liter"
    },
    "answer": "A",
    "explanation": "A normal gap acidosis with high chloride after large saline volumes is corrected by using balanced fluid and giving less of it. Bicarbonate while continuing saline misses the cause. Normal lactate and the pattern do not suggest ischemia. Starch solutions cause kidney injury.",
    "id": 42
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A 71-year-old man with long-standing hypertension, usual pressure 165/90 mmHg, is oliguric after colectomy with a MAP of 66 mmHg. He is not fluid responsive. What is best?",
    "options": {
      "A": "Keep the current target, because 65 mmHg is sufficient for every adult",
      "B": "Give repeated 500 mL boluses until the urine output doubles from baseline",
      "C": "Start a furosemide infusion to force urine output while pressure stays unchanged",
      "D": "Raise the MAP target toward his usual range using norepinephrine, then reassess kidney output"
    },
    "answer": "D",
    "explanation": "Chronic hypertension shifts renal autoregulation upward, so a higher individual target is reasonable when the kidneys are failing and flow is adequate. The standard floor is not right for everyone. More fluid in a nonresponder only adds edema. A diuretic does not restore perfusion.",
    "id": 43
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "Six hours after a right pneumonectomy, urine output is 25 mL per hour, pressure is 112/66 mmHg, the patient is warm and alert and lactate is normal. What is the best action?",
    "options": {
      "A": "Give a 1 liter balanced crystalloid bolus over 30 minutes to lift urine output above 50 mL hourly",
      "B": "Observe closely without a bolus, since perfusion is adequate and lungs are vulnerable",
      "C": "Start a dopamine infusion at a low dose to protect the kidneys overnight",
      "D": "Give 500 mL of 25 percent albumin to pull water back from the lung tissue"
    },
    "answer": "B",
    "explanation": "Modest oliguria with good perfusion is often hormonal, and after pneumonectomy extra fluid risks severe lung injury, so observe and review. A liter bolus is hazardous. Low-dose dopamine does not protect kidneys. Concentrated albumin expands intravascular volume and can overload the remaining lung.",
    "id": 44
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A patient 10 hours after carotid endarterectomy has a pressure of 196/100 mmHg, a new headache and no bladder distension. Pain is controlled. What is the best treatment?",
    "options": {
      "A": "Sublingual immediate-release nifedipine capsule repeated every 20 minutes",
      "B": "Intravenous hydralazine 40 mg as a single dose with checks every 4 hours",
      "C": "A titrated nicardipine infusion with neurologic checks and surgeon review",
      "D": "No treatment until the morning, since high pressure protects the fresh repair"
    },
    "answer": "C",
    "explanation": "Severe hypertension with headache after carotid surgery risks hyperperfusion and neck bleeding, so use a titratable drug and examine for neurologic change. Sublingual nifedipine causes abrupt falls. A large hydralazine dose is unpredictable. Leaving it untreated endangers brain and repair.",
    "id": 45
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A patient is given 250 mL of crystalloid for hypotension, and stroke volume rises by only 3 percent. MAP remains 58 mmHg with warm limbs. What is next?",
    "options": {
      "A": "Start norepinephrine and reassess cardiac function and the cause of vasodilation",
      "B": "Give another 1 liter of crystalloid rapidly, because the first small portion could not act",
      "C": "Stop all monitoring, since the fluid test has already settled the diagnosis",
      "D": "Begin dobutamine first, as warm limbs indicate a failing left ventricle here"
    },
    "answer": "A",
    "explanation": "No rise in stroke volume means fluid will not help, and warm limbs with low pressure suggest vasodilation, so a vasopressor and a search for cause follow. A large bolus adds edema. Monitoring continues. Warm extremities do not indicate pump failure, and dobutamine can lower pressure.",
    "id": 46
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A 28-year-old woman with preeclampsia is in the ICU after cesarean delivery with hemorrhage now controlled. Which fluid order is most appropriate?",
    "options": {
      "A": "Run maintenance crystalloid at 150 mL per hour until urine output is brisk",
      "B": "Limit total intake to about 80 mL per hour and watch lungs and saturation",
      "C": "Give scheduled 500 mL albumin boluses every 4 hours to raise oncotic pressure",
      "D": "Use dextrose in water at 125 mL per hour to reduce her sodium intake"
    },
    "answer": "B",
    "explanation": "Preeclampsia brings capillary leak and a high risk of pulmonary edema, so total intake is restricted with close respiratory monitoring. High-rate crystalloid invites edema. Repeated albumin expands volume and can flood the lungs. Large amounts of water cause hyponatremia.",
    "id": 47
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "On day 3 after emergency surgery, a ventilated man is off vasopressors, 7 kg above admission weight with lung edema and stable creatinine. What is the best plan?",
    "options": {
      "A": "Continue maintenance fluid to protect the kidneys until creatinine falls further",
      "B": "Give a fluid bolus each time urine output falls below 0.5 mL/kg/h",
      "C": "Change maintenance to 3 percent saline to draw water out of the tissues",
      "D": "Stop unneeded fluids and add a diuretic aiming for a modest negative balance"
    },
    "answer": "D",
    "explanation": "He is in the removal phase, so stop excess input and use diuretics with electrolyte checks to reach a moderate negative balance. Continuing maintenance worsens edema. Chasing urine output with boluses undoes removal. Hypertonic saline as maintenance adds a sodium load.",
    "id": 48
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A man with traumatic brain injury and a splenic repair needs isotonic fluid for hypovolemia. Which choice is most appropriate?",
    "options": {
      "A": "Lactated Ringer solution, because it is slightly hypotonic relative to plasma",
      "B": "Twenty percent albumin, which has shown benefit for all brain injured patients",
      "C": "Normal saline, which avoids the mild hypotonicity that may worsen his brain swelling",
      "D": "Five percent dextrose, which supplies glucose to the injured brain cells"
    },
    "answer": "C",
    "explanation": "Isotonic saline is favored in traumatic brain injury because hypotonic fluids can increase cerebral edema. Lactated Ringer is mildly hypotonic. Albumin resuscitation has been associated with harm in this group. Dextrose in water moves into brain cells and raises pressure.",
    "id": 49
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A patient on 1 L of nutrition and many antibiotic infusions also has maintenance fluid at 125 mL per hour. He is becoming edematous. What should be reviewed first?",
    "options": {
      "A": "All sources of intake, stopping maintenance fluid that other inputs already cover",
      "B": "The daily dose of protein in the nutrition bag, which is the main cause of edema",
      "C": "The serum albumin, replacing it first to draw the edema back",
      "D": "The thyroid function, which explains most edema in the postoperative period"
    },
    "answer": "A",
    "explanation": "Hidden fluid from diluents and nutrition often supplies all daily needs, so maintenance can be stopped and infusions concentrated. Protein does not cause edema in this way. A line position does not cause swelling. Thyroid disease is an uncommon explanation here.",
    "id": 50
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A 62-year-old woman 3 days after colon surgery is febrile, warm and hypotensive with a MAP of 55 mmHg after adequate fluid. Which vasopressor should be started first?",
    "options": {
      "A": "Dopamine at a low renal dose to protect the kidneys and support pressure",
      "B": "Norepinephrine, titrated to the target pressure while seeking the source",
      "C": "Phenylephrine infusion as first choice to avoid raising the heart rate",
      "D": "Vasopressin titrated rapidly upward as the only drug until pressure normalizes"
    },
    "answer": "B",
    "explanation": "Norepinephrine is first-line in septic distributive shock. Low-dose dopamine does not protect kidneys and causes arrhythmias. Phenylephrine can reduce stroke volume and is not preferred. Vasopressin is an added fixed-dose agent, not a titrated first drug. Source search proceeds alongside.",
    "id": 51
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A patient on norepinephrine at 0.35 mcg/kg/min for septic shock after laparotomy has a MAP of 61 mmHg. Filling is adequate and cardiac function good. What is the best addition?",
    "options": {
      "A": "Dobutamine at 10 mcg/kg/min to raise the output of an already strong heart",
      "B": "A second liter of saline given rapidly to open the circulation further",
      "C": "Vasopressin at 0.03 units per minute, with continued search for the source",
      "D": "Low-dose dopamine at 2 mcg/kg/min to improve blood flow to the kidneys"
    },
    "answer": "C",
    "explanation": "Adding fixed-dose vasopressin in this range is supported and may spare catecholamine. Dobutamine does not help good contractility and may drop pressure. More saline in a filled patient adds edema. Low-dose dopamine lacks benefit and provokes arrhythmia.",
    "id": 52
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A patient 8 hours after nephrectomy has heart rate 128, pressure 86/60 mmHg, cold hands, a dry drain and hemoglobin falling from 11 to 7.8 g/dL. What is most important?",
    "options": {
      "A": "Treat this as hemorrhage, transfuse and call the surgeon despite the currently dry drain",
      "B": "Exclude bleeding because an empty drain shows there is no internal loss",
      "C": "Start a high-dose norepinephrine infusion and recheck hemoglobin next morning",
      "D": "Give metoprolol to slow the heart and improve filling before any other step"
    },
    "answer": "A",
    "explanation": "Tachycardia, cold limbs and a falling hemoglobin indicate hemorrhage, and drains can be blocked or miss a retroperitoneal collection, so blood and surgical review are needed. A dry drain does not exclude bleeding. Vasopressors alone and delayed rechecks are dangerous. A beta blocker removes compensation.",
    "id": 53
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "Minutes after a cefazolin redose, a ventilated patient has hypotension, flushing, wheeze and rising airway pressure. What is the first drug?",
    "options": {
      "A": "Diphenhydramine 50 mg intravenously, repeated if the flushing does not settle",
      "B": "Methylprednisolone 125 mg, followed by observation for an hour before others",
      "C": "Vasopressin 1 unit boluses as the sole therapy for the low blood pressure",
      "D": "Epinephrine in titrated intravenous or intramuscular doses with fluid"
    },
    "answer": "D",
    "explanation": "This is anaphylaxis, where epinephrine is the first and essential drug, with fluid and removal of the trigger. Antihistamine and steroid do not reverse airway or circulatory collapse quickly. Vasopressin may be a rescue addition but does not replace epinephrine.",
    "id": 54
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A man on prednisone 10 mg daily for 2 years is hypotensive despite fluid and norepinephrine after hip surgery. No bleeding or sepsis is found. What next?",
    "options": {
      "A": "Wait for a random cortisol result before considering any steroid treatment",
      "B": "Give hydrocortisone 100 mg now, then 50 mg every 6 hours and monitor glucose",
      "C": "Double the home prednisone dose by mouth at the next scheduled morning time",
      "D": "Give dexamethasone 1 mg and repeat only if the pressure falls again tomorrow"
    },
    "answer": "B",
    "explanation": "Long-term steroid use can cause adrenal suppression, so treat refractory hypotension with stress-dose hydrocortisone immediately. Waiting for cortisol delays care. A small oral increase is too little and unreliable. A small dexamethasone dose lacks the needed effect.",
    "id": 55
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "After cardiac surgery, a patient has MAP 54 mmHg, cardiac index 3.4 L/min/m2 and low systemic vascular resistance despite filling. What is the best description and treatment?",
    "options": {
      "A": "Cardiogenic shock, treated with dobutamine and a diuretic without pressors",
      "B": "Hypovolemia, treated with several liters of crystalloid over the first hour",
      "C": "Vasoplegia, treated with norepinephrine and then fixed-dose vasopressin",
      "D": "Tamponade, treated by draining the pericardium with a needle at the bedside"
    },
    "answer": "C",
    "explanation": "High output with low resistance is vasoplegia, managed with vasopressors and, if refractory, rescue agents. Cardiogenic shock shows low output. Hypovolemia would give low output. Tamponade raises filling pressures and lowers output, and it is handled by the cardiac surgeon.",
    "id": 56
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A patient with pulmonary hypertension develops hypotension and a dilated right ventricle after abdominal surgery. Which plan is safest?",
    "options": {
      "A": "Support systemic pressure, avoid large boluses, correct acidosis and hypoxemia",
      "B": "Give 2 liters of fluid to increase right ventricular filling pressure further",
      "C": "Allow hypercapnia to 70 mmHg so that pulmonary vessels dilate and relax",
      "D": "Stop the home pulmonary vasodilator until the blood pressure is fully stable"
    },
    "answer": "A",
    "explanation": "The right ventricle depends on systemic pressure for perfusion and fails with volume load, so keep pressure up, correct gas exchange and lower pulmonary resistance. Large boluses worsen septal shift. Hypercapnia constricts pulmonary vessels. Stopping pulmonary therapy can be fatal.",
    "id": 57
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A patient with a creatinine clearance of 25 mL/min and low output heart failure after surgery needs an inotrope. What is the concern with milrinone?",
    "options": {
      "A": "It cannot act in patients who are already receiving a beta blocker medication",
      "B": "It is a pure vasoconstrictor that raises pulmonary resistance in these patients",
      "C": "It wears off within seconds, so weaning is needed only when dialysis stops",
      "D": "It accumulates in kidney impairment and may cause prolonged hypotension"
    },
    "answer": "D",
    "explanation": "Milrinone is renally cleared, so kidney impairment prolongs hypotension and arrhythmia; dose reduction or an alternative is needed. It works independently of beta receptors. It dilates rather than constricts. Its half-life is hours, not seconds.",
    "id": 58
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A patient 5 days after esophagectomy needs rising norepinephrine, has new atrial fibrillation and a chest drain turning cloudy. What should happen first?",
    "options": {
      "A": "Call the surgeon for suspected leak while resuscitating and giving antibiotics",
      "B": "Increase the amiodarone infusion and repeat the examination in the morning",
      "C": "Start hydrocortisone and accept the current trend for another full day",
      "D": "Remove the chest drain, since cloudy output usually means it is colonized"
    },
    "answer": "A",
    "explanation": "Rising vasopressor, new fibrillation and cloudy drainage suggest anastomotic leak, needing surgical review, imaging, antibiotics and source control now. Treating rhythm alone misses the cause. Steroids do not treat a leak. Removing the drain loses drainage and evidence.",
    "id": 59
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "Norepinephrine is running peripherally when the nurse finds the forearm pale, cool and swollen at the cannula. What is the best response?",
    "options": {
      "A": "Increase the infusion rate so that the blood pressure remains above target",
      "B": "Apply ice for an hour and continue the drug through the same cannula",
      "C": "Stop there, move the infusion and infiltrate phentolamine around the area",
      "D": "Remove the cannula at once, elevate the arm and apply a warm compress"
    },
    "answer": "C",
    "explanation": "Extravasation needs the drug stopped at that site, aspiration through the catheter where possible and phentolamine infiltration, with the infusion moved. Continuing worsens injury. Ice adds vasoconstriction. Removing the catheter first loses the chance to aspirate and leaves tissue untreated.",
    "id": 60
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 76-year-old man with diabetes, 1 day after femoral-popliteal bypass, has no pain; heart rate 112, blood pressure 98/56, hemoglobin 7.6 g/dL, troponin rising from 20 to 140 ng/L, ECG unchanged; what is the best next step?",
    "options": {
      "A": "Start a full-dose heparin infusion with bolus and arrange coronary angiography tonight",
      "B": "Give metoprolol 25 mg orally and recheck the troponin tomorrow morning",
      "C": "Correct anemia and hypotension, repeat ECG and troponin, and discuss aspirin with the surgeon",
      "D": "Record the value as expected postoperative release and continue routine ward observations"
    },
    "answer": "C",
    "explanation": "The picture is supply and demand mismatch from anemia and hypotension, so reversing those comes first, with serial testing and a shared antiplatelet decision. A heparin infusion with angiography risks bleeding for an event that is likely demand driven. Oral metoprolol can deepen hypotension and mask bleeding. Dismissing the rise ignores a marker strongly linked to later death.",
    "id": 61
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 68-year-old woman, 2 days after open colectomy, develops chest pressure with 3 mm ST elevation in the inferior leads; blood pressure is 118/70 and drains are minimal; what is the priority?",
    "options": {
      "A": "Call cardiology and the surgeon now to plan urgent coronary angiography",
      "B": "Give intravenous alteplase after confirming that the abdominal drains remain dry",
      "C": "Repeat troponin in 6 hours and arrange a stress test before discharge",
      "D": "Start a diltiazem infusion and transfer to a telemetry bed for observation"
    },
    "answer": "A",
    "explanation": "ST elevation with symptoms indicates likely coronary occlusion, and catheter-based reperfusion planned jointly is preferred. Alteplase is generally contraindicated after recent abdominal surgery regardless of drain output. Waiting 6 hours and stress testing delays reperfusion of an active infarct. Diltiazem does not open an occluded artery and may worsen hypotension or bradycardia in inferior infarction.",
    "id": 62
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "An 80-year-old man, 2 days after hemicolectomy, is 4.5 L positive, hypertensive at 172/94, breathing 30 per minute with bilateral B-lines; he takes furosemide 40 mg daily; what should be given first?",
    "options": {
      "A": "A 500 mL balanced crystalloid bolus to improve his falling urine output",
      "B": "Oral furosemide 20 mg now, with reassessment of weight the following morning",
      "C": "Intravenous metoprolol 5 mg repeated until the heart rate is below 60",
      "D": "Intravenous furosemide at or above his home dose, with nitroglycerin and positive pressure"
    },
    "answer": "D",
    "explanation": "He is congested and hypertensive, so intravenous loop diuretic at least equal to the home dose, vasodilator therapy and positive airway pressure treat preload, afterload and work of breathing. A bolus worsens edema, and a small oral dose is too slow. Aggressive beta-blockade can precipitate shock in acute decompensation.",
    "id": 63
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "Two hours after intravenous furosemide for postoperative congestion, a 72-year-old woman has made 60 mL of urine and her spot urine sodium is 32 mmol/L; what is the best action?",
    "options": {
      "A": "Wait until the next scheduled dose in 12 hours and recheck daily weight",
      "B": "Double the intravenous loop diuretic dose and monitor urine output hourly",
      "C": "Stop diuretic therapy and give albumin to restore intravascular volume",
      "D": "Begin low-dose dopamine infusion for the purpose of protecting kidney function"
    },
    "answer": "B",
    "explanation": "Low urine sodium and poor early output show an inadequate natriuretic response, so escalating the dose is correct. Waiting 12 hours prolongs hypoxemia. Stopping diuretics with albumin adds volume to a congested patient. Low-dose dopamine has not been shown to protect the kidneys and can provoke arrhythmias.",
    "id": 64
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 66-year-old man after aortic surgery has MAP 58, cardiac index 1.8, cold extremities, lactate 4.1 and ejection fraction 20 percent despite adequate filling; he is on no infusions; what is the best initial therapy?",
    "options": {
      "A": "Start milrinone with a full loading bolus and titrate the infusion to cardiac index",
      "B": "Give 2 L of balanced crystalloid and reassess lactate and cardiac index after it infuses",
      "C": "Start norepinephrine to restore pressure, then add dobutamine for low output",
      "D": "Start phenylephrine as a single agent and titrate upward until the lactate level normalizes"
    },
    "answer": "C",
    "explanation": "Cardiogenic shock needs perfusion pressure with norepinephrine and then inotropic support with dobutamine. Bolused milrinone without a vasopressor can cause profound hypotension. Large fluid volumes raise filling pressures in a failing ventricle. Phenylephrine alone raises afterload and can lower cardiac output further without improving flow.",
    "id": 65
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 59-year-old woman after pelvic surgery is hypotensive; ultrasound shows a dilated, weak right ventricle, septal flattening, a small underfilled left ventricle and SpO2 86 percent; which approach is best?",
    "options": {
      "A": "Give repeated 500 mL crystalloid boluses until the left ventricle appears well filled on ultrasound",
      "B": "Start a nitroprusside infusion to reduce right ventricular wall tension and improve forward flow quickly",
      "C": "Intubate and raise tidal volume and positive end-expiratory pressure to improve oxygen saturation quickly",
      "D": "Support pressure with norepinephrine, correct hypoxemia, limit fluid and evaluate for embolism"
    },
    "answer": "D",
    "explanation": "A failing right ventricle needs systemic perfusion pressure, lower pulmonary vascular resistance through oxygenation, and a search for embolism. Repeated boluses shift the septum and reduce left-sided filling further. Nitroprusside drops systemic pressure and right coronary flow. Large tidal volumes and high airway pressures raise right ventricular afterload.",
    "id": 66
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 74-year-old man with severe aortic stenosis becomes hypotensive at 82/48 during epidural analgesia on day 1 after gastrectomy; heart rate is 84 in sinus rhythm; what is best?",
    "options": {
      "A": "Give phenylephrine, assess volume, and reduce the epidural infusion rate",
      "B": "Start a nitroglycerin infusion to lower ventricular wall stress and ischemia",
      "C": "Give dobutamine first to overcome the fixed obstruction to ejection",
      "D": "Give intravenous metoprolol to lengthen the diastolic filling period"
    },
    "answer": "A",
    "explanation": "Severe aortic stenosis depends on coronary perfusion pressure and preload, so a vasoconstrictor, volume assessment and less sympathectomy are right. Nitroglycerin reduces preload and pressure and can cause collapse. Dobutamine cannot overcome a fixed valve and can add hypotension and tachycardia. Metoprolol lowers contractility when pressure is already inadequate.",
    "id": 67
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 70-year-old woman with end-stage kidney disease has troponin 90 ng/L on day 1 after fistula revision, identical to her preoperative value, with no symptoms and a stable ECG; how should this be interpreted?",
    "options": {
      "A": "Acute type 1 infarction requiring immediate aspirin, heparin and coronary angiography",
      "B": "Chronic myocardial injury, with serial testing if new symptoms or changes appear",
      "C": "Laboratory error, since kidney disease does not affect cardiac troponin concentrations",
      "D": "New injury after surgery, because any value above the reference limit is acute"
    },
    "answer": "B",
    "explanation": "An unchanged value shows chronic injury, which still marks higher risk but is not an acute event. Treating it as type 1 infarction exposes her to bleeding without evidence of ischemia. Kidney disease commonly raises troponin, so laboratory error is unlikely. Acute injury requires a rise or fall, not merely a high value.",
    "id": 68
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 33-year-old woman, 10 days after cesarean delivery, is readmitted to the surgical ICU for wound washout and develops orthopnea; ejection fraction is 30 percent with no coronary risk factors; what is most likely?",
    "options": {
      "A": "Type 1 myocardial infarction from long-standing atherosclerotic disease unmasked by the stress of surgery",
      "B": "Fat embolism syndrome arising from disrupted subcutaneous tissue during the washout, needing supportive care",
      "C": "Severe aortic stenosis unmasked by the normal fluid shifts after delivery",
      "D": "Peripartum cardiomyopathy, needing diuresis and cardiology care with attention to lactation"
    },
    "answer": "D",
    "explanation": "New ventricular dysfunction near delivery without another cause fits peripartum cardiomyopathy. Atherosclerotic infarction is unlikely without risk factors or regional findings. Fat embolism follows long bone fracture and marrow injury, not a soft tissue washout. Severe aortic stenosis would be visible on the echocardiogram and is rare at this age.",
    "id": 69
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 77-year-old man with a coronary stent placed 2 months ago is stable 1 day after urgent cholecystectomy; aspirin and clopidogrel were held; what is the best plan?",
    "options": {
      "A": "Continue holding both drugs until the surgical clinic visit at 6 weeks confirms complete wound healing",
      "B": "Agree with the surgeon to resume antiplatelet therapy as soon as hemostasis allows",
      "C": "Replace both drugs with daily prophylactic-dose enoxaparin, which protects the stent and limits wound bleeding",
      "D": "Give a fibrinolytic dose if the troponin rises during the first day"
    },
    "answer": "B",
    "explanation": "A recent stent is at real risk of thrombosis, so early resumption agreed with the surgeon is essential. Waiting 6 weeks leaves the stent unprotected. Prophylactic enoxaparin prevents venous clots but does not replace platelet inhibition. Fibrinolysis after abdominal surgery carries a high bleeding risk and is not a preventive strategy.",
    "id": 70
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 70-year-old man, 3 days after sigmoid colectomy, develops AF at 135 with temperature 38.4 C, blood pressure 112/68 and a distended tender abdomen; what is the priority?",
    "options": {
      "A": "Give repeated intravenous diltiazem boluses every 15 minutes until the heart rate falls below 80",
      "B": "Perform immediate synchronized cardioversion at 200 joules with light sedation before any abdominal evaluation",
      "C": "Start a therapeutic heparin infusion with bolus before any further assessment",
      "D": "Evaluate urgently for anastomotic leak and sepsis while controlling the ventricular rate"
    },
    "answer": "D",
    "explanation": "New AF with fever and abdominal findings suggests a leak, and the rhythm will persist until source control. Forcing the rate very low removes compensation in sepsis. He is not unstable enough for urgent cardioversion. Heparin before evaluating a likely surgical catastrophe risks bleeding and delays diagnosis.",
    "id": 71
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 77-year-old woman, 2 days after lobectomy, has AF at 160, blood pressure 74/40, cool extremities and new confusion; potassium is 4.1 mmol/L; what should be done now?",
    "options": {
      "A": "Give amiodarone 150 mg over 10 minutes and reassess after the maintenance infusion starts",
      "B": "Perform synchronized cardioversion with pads, using at least 200 joules biphasic energy",
      "C": "Give metoprolol 5 mg intravenously and repeat the dose every 5 minutes as needed",
      "D": "Deliver an unsynchronized 100 joule shock and then reassess the rhythm and pulse"
    },
    "answer": "B",
    "explanation": "Shock and confusion from a rapid rhythm call for immediate synchronized cardioversion. Waiting on an amiodarone infusion is too slow. Beta-blockade worsens hypotension. An unsynchronized shock in a patient with a pulse can induce ventricular fibrillation, and 100 joules is a low starting energy for atrial fibrillation.",
    "id": 72
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 64-year-old man with ejection fraction 25 percent, 1 day after nephrectomy, is in AF at 138 with blood pressure 98/62 and mild crackles; which drug is most appropriate?",
    "options": {
      "A": "Intravenous amiodarone loading, then a maintenance infusion with pressure monitoring",
      "B": "Intravenous diltiazem bolus of 0.25 mg/kg followed by an infusion at 10 mg per hour",
      "C": "Oral flecainide as a single loading dose to restore sinus rhythm quickly",
      "D": "Intravenous verapamil 5 mg repeated after 15 minutes if the rate persists"
    },
    "answer": "A",
    "explanation": "Amiodarone controls rate with less negative inotropy and suits a weak ventricle with soft pressure. Diltiazem and verapamil depress contractility and can cause shock when ejection fraction is this low. Flecainide is avoided in structural heart disease because of proarrhythmia.",
    "id": 73
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 58-year-old woman after hysterectomy has a sudden regular narrow tachycardia at 180, blood pressure 118/74, without distress, and vagal maneuvers fail; what is next?",
    "options": {
      "A": "Synchronized cardioversion at 200 joules without sedation because the heart rate is very high",
      "B": "Intravenous digoxin loading dose of 0.5 mg with reassessment of the rhythm and rate in 6 hours",
      "C": "Adenosine 6 mg rapid intravenous push with flush while recording a continuous rhythm strip",
      "D": "Amiodarone 300 mg intravenous push, repeated once if the tachycardia continues"
    },
    "answer": "C",
    "explanation": "A stable regular narrow tachycardia is treated with adenosine, which often terminates it and clarifies the mechanism. Cardioversion without sedation is unwarranted in a stable patient. Digoxin acts too slowly. A rapid amiodarone push of 300 mg is a cardiac arrest dose and causes hypotension.",
    "id": 74
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "An 81-year-old man on methadone, ondansetron and levofloxacin after hip surgery has runs of polymorphic VT; QTc is 560 ms and potassium 3.1 mmol/L; what is best?",
    "options": {
      "A": "Start amiodarone 150 mg loading and continue the current medications with daily 12-lead ECG review",
      "B": "Give intravenous lidocaine infusion and fluid restrict until the rhythm settles",
      "C": "Give atropine every 3 minutes until the heart rate reaches 140 beats per minute",
      "D": "Give magnesium, replace potassium, stop prolonging drugs and prepare to defibrillate"
    },
    "answer": "D",
    "explanation": "This is torsades with a long QT, so magnesium, potassium and drug withdrawal are the core treatment. Amiodarone prolongs QT further. Lidocaine does not correct the causes and fluid restriction is irrelevant. Repeated atropine to very high rates risks ischemia and is not a reliable way to raise rate.",
    "id": 75
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 69-year-old man, 4 days after coronary bypass, has AF persisting 60 hours, is stable at 92 per minute, and has CHA2DS2-VASc 4; what is the best plan?",
    "options": {
      "A": "Cardiovert today without imaging, since restoring sinus rhythm removes the near-term stroke risk",
      "B": "Plan anticoagulation with the surgeon and image before any cardioversion",
      "C": "Give aspirin alone and repeat the rhythm assessment at the 6-week clinic visit",
      "D": "Stop all rate-controlling drugs so the atrium can recover its normal function"
    },
    "answer": "B",
    "explanation": "AF beyond 48 hours needs anticoagulation when bleeding risk permits, and transesophageal imaging or 3 weeks of therapy before elective cardioversion. Unprotected cardioversion risks embolism, which rises after conversion. Aspirin is inadequate stroke prevention for AF. Stopping rate control invites rapid rates.",
    "id": 76
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 45-year-old woman with a known accessory pathway develops irregular wide-complex tachycardia at 220 after appendectomy; blood pressure is 92/58; which action is appropriate?",
    "options": {
      "A": "Synchronized cardioversion, with procainamide if pressure stays adequate",
      "B": "Intravenous diltiazem bolus and infusion to slow conduction through the atrioventricular node",
      "C": "Adenosine 12 mg rapid push to block the node and terminate the rhythm",
      "D": "Intravenous digoxin to reduce the ventricular rate over the next few hours"
    },
    "answer": "A",
    "explanation": "Pre-excited AF needs cardioversion or an agent that slows the pathway such as procainamide. Diltiazem, adenosine and digoxin block the node and can favor rapid pathway conduction and ventricular fibrillation.",
    "id": 77
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A heart transplant recipient has symptomatic bradycardia at 34 with hypotension 4 hours after an abdominal operation; which treatment is most likely to work?",
    "options": {
      "A": "Atropine 1 mg intravenously, repeated every 3 to 5 minutes up to a total of 3 mg",
      "B": "Adenosine 3 mg through the central line to reset sinus node activity and restore a normal rate",
      "C": "Isoproterenol or epinephrine infusion with transcutaneous pacing pads applied and ready",
      "D": "Intravenous calcium gluconate followed by an observation period of 30 minutes"
    },
    "answer": "C",
    "explanation": "The denervated heart responds to direct beta agonists and pacing. Atropine acts through the vagus nerve, which no longer supplies the graft, so it is unreliable. Adenosine worsens bradycardia. Calcium has a role in hyperkalemia or channel blocker toxicity but is not the treatment here.",
    "id": 78
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 66-year-old man, 1 day after abdominal aortic repair, has a narrow regular rhythm at 118 with upright P waves, urine output 15 mL per hour and drain output rising; what is best?",
    "options": {
      "A": "Start an esmolol infusion and titrate upward until the heart rate reaches a range of 70 to 80",
      "B": "Perform synchronized cardioversion at 100 joules to restore a normal rate and improve renal perfusion",
      "C": "Give adenosine 6 mg to identify a hidden flutter wave pattern on the strip",
      "D": "Assess for hemorrhage and hypovolemia, check hemoglobin and contact the surgeon"
    },
    "answer": "D",
    "explanation": "This is sinus tachycardia compensating for likely blood loss, so the cause must be treated. Esmolol removes compensation and can cause collapse. Cardioversion does not convert sinus rhythm. Adenosine adds no value when P waves are clear and the clinical cause is evident.",
    "id": 79
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 34-week pregnant woman, 6 hours after cholecystectomy, has AF at 170 with blood pressure 78/46 and dyspnea; which response is correct?",
    "options": {
      "A": "Delay rhythm treatment until a formal obstetric ultrasound confirms fetal well-being and placental position",
      "B": "Cardiovert with synchronization, using left uterine displacement, experienced staff and fetal monitoring when available",
      "C": "Start an amiodarone infusion as first choice, since electrical shocks carry a high risk of fetal harm",
      "D": "Give a direct oral anticoagulant and wait 3 weeks before any rhythm treatment"
    },
    "answer": "B",
    "explanation": "Maternal instability threatens both patients, and cardioversion at usual energy is safe in pregnancy. Waiting for imaging prolongs hypoperfusion. Amiodarone carries fetal thyroid risk and is slower. Delaying 3 weeks is impossible in shock, and direct oral anticoagulants are generally avoided in pregnancy.",
    "id": 80
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 71-year-old man, 6 hours after aortobifemoral bypass, becomes pulseless with a narrow rhythm at 120 on the monitor after rising heart rate and drain output; what is the priority?",
    "options": {
      "A": "Deliver a 200 joule biphasic shock, then resume compressions for 2 minutes before reassessing",
      "B": "Start compressions, give epinephrine, begin massive transfusion and summon the surgeon",
      "C": "Give amiodarone 300 mg intravenously and repeat a rhythm check after one further minute of compressions",
      "D": "Obtain a computed tomography angiogram of the chest and abdomen before further drug therapy"
    },
    "answer": "B",
    "explanation": "This is PEA from likely hemorrhage, needing compressions, early epinephrine, blood and operative control. Shocks and amiodarone apply to VF or pulseless VT, not a narrow organized rhythm. Transporting a pulseless bleeding patient for imaging delays treatment of the cause.",
    "id": 81
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 65-year-old woman, 3 hours after mitral valve surgery, is in VF on the monitor; pads are on and the charged defibrillator is at the bedside; what is best?",
    "options": {
      "A": "Give epinephrine 1 mg and perform 2 minutes of compressions before any shock",
      "B": "Perform pericardiocentesis at the bedside before attempting defibrillation or compressions",
      "C": "Start compressions and wait for the surgeon before using any electrical therapy",
      "D": "Deliver up to 3 stacked shocks promptly, then start compressions and prepare for resternotomy"
    },
    "answer": "D",
    "explanation": "After cardiac surgery, rapid stacked shocks before compressions can restore rhythm without injuring grafts, with resternotomy prepared if they fail. A full epinephrine dose and delayed shocks are not the sequence. Blind pericardiocentesis does not treat VF. Waiting for the surgeon wastes the best window.",
    "id": 82
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 58-year-old man receiving ventilation after an esophagectomy arrests with rising airway pressures, absent right breath sounds and distended neck veins; what should be done?",
    "options": {
      "A": "Order an urgent portable chest radiograph and wait for the image before treating a possible pneumothorax",
      "B": "Give a 2 L crystalloid bolus while increasing the set ventilator rate and positive end-expiratory pressure",
      "C": "Perform immediate right finger thoracostomy or needle decompression, then place a drain",
      "D": "Administer systemic fibrinolytic therapy for presumed massive pulmonary embolism now"
    },
    "answer": "C",
    "explanation": "The findings indicate tension pneumothorax, which is decompressed on clinical grounds. Radiography delays relief. Fluid and faster ventilation do not release trapped gas and faster breaths can worsen it. Fibrinolysis does not fit unilateral absent breath sounds and carries major bleeding risk after surgery.",
    "id": 83
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 76-year-old woman receiving a continuous wound catheter infusion after nephrectomy develops circumoral numbness, a seizure and wide-complex bradycardia with hypotension; what is best?",
    "options": {
      "A": "Stop the infusion, control airway and seizure, and give 20 percent lipid emulsion",
      "B": "Give vasopressin 40 units followed by a calcium channel blocker infusion to stabilize the rhythm",
      "C": "Bolus lidocaine 100 mg intravenously and start an infusion to treat the wide-complex rhythm",
      "D": "Continue the infusion at half rate while obtaining an urgent head scan"
    },
    "answer": "A",
    "explanation": "This is local anesthetic systemic toxicity, treated by stopping the drug, airway support, benzodiazepine for seizures and lipid emulsion. Vasopressin and calcium channel blockers are avoided. Lidocaine adds more local anesthetic. Continuing the infusion and imaging the head misses the cause.",
    "id": 84
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 69-year-old man receives compressions for asystole after liver surgery; the arterial diastolic pressure during compressions is 14 mm Hg and ETCO2 is 9 mm Hg; what next?",
    "options": {
      "A": "Stop resuscitation now, since these low values indicate that survival is very unlikely despite further effort",
      "B": "Give sodium bicarbonate every cycle and raise ventilation to 30 breaths per minute to correct acidosis",
      "C": "Switch to shocks at 200 joules to stimulate the myocardium into organized activity",
      "D": "Improve compression depth and rotation, confirm the tube and seek bleeding and other causes"
    },
    "answer": "D",
    "explanation": "Low values call for better technique and a search for causes such as hemorrhage. A single early reading does not justify stopping. Routine bicarbonate with fast ventilation reduces venous return. Asystole is not shockable, so shocks only interrupt compressions.",
    "id": 85
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 52-year-old man with acute kidney injury after limb revascularization develops peaked T waves, then a wide pulseless rhythm; which combination is most urgent?",
    "options": {
      "A": "Calcium chloride, insulin with dextrose, bicarbonate when acidotic, and compressions",
      "B": "Magnesium sulfate 2 g, amiodarone 300 mg and an immediate synchronized shock at 200 joules",
      "C": "Atropine 3 mg as a single dose followed by transcutaneous pacing alone",
      "D": "Fluid bolus of 2 L and intravenous furosemide 80 mg before compressions"
    },
    "answer": "A",
    "explanation": "Reperfusion with kidney injury produces hyperkalemia, so membrane stabilization and potassium shifting join compressions. Magnesium and amiodarone do not lower potassium and pulseless rhythms are not synchronized. Atropine and pacing will not overcome the potassium. Diuretics and fluid are too slow and delay compressions.",
    "id": 86
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 30-week pregnant woman arrests 2 hours after an emergency appendectomy; compressions have begun; which additional action is most important?",
    "options": {
      "A": "Place her fully on the left side and continue compressions in that position",
      "B": "Apply manual left uterine displacement and prepare for resuscitative delivery without delay",
      "C": "Withhold epinephrine because vasoconstriction will reduce blood flow to the placenta",
      "D": "Delay defibrillation until continuous fetal heart monitoring has been connected"
    },
    "answer": "B",
    "explanation": "Relieving aortocaval compression and delivering quickly if ROSC does not occur improve maternal resuscitation. Full lateral tilt makes compressions ineffective. Standard drugs and defibrillation are used in pregnancy. Fetal monitoring must not delay shocks.",
    "id": 87
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 63-year-old man achieves ROSC after PEA from pulmonary embolism on day 4 after knee revision; he does not follow commands; what temperature plan is appropriate?",
    "options": {
      "A": "Cool to 30 C for 12 hours to maximize protection of the brain",
      "B": "Monitor temperature every 8 hours and treat fever once it rises above 39.5 C",
      "C": "Choose a constant target between 32 and 37.5 C for at least 36 hours",
      "D": "Rewarm actively to 38.5 C to improve cardiac contractility and renal perfusion"
    },
    "answer": "C",
    "explanation": "Comatose patients benefit from deliberate temperature control with fever prevention, using a target chosen with bleeding risk in mind. Cooling to 30 C is below the recommended range and increases arrhythmia and coagulopathy. Ignoring temperature allows harmful fever. Deliberate hyperthermia worsens brain injury.",
    "id": 88
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A family asks 24 hours after ROSC whether an 80-year-old man will recover; he remains on fentanyl and propofol at 36 C; what is the best response?",
    "options": {
      "A": "Tell them that prognosis needs multimodal assessment after at least 72 hours",
      "B": "State that absent movement today means recovery is not a realistic possibility",
      "C": "Explain that a single normal head scan now predicts a full recovery",
      "D": "Recommend withdrawing life support because of his age and the arrest duration"
    },
    "answer": "A",
    "explanation": "Sedation and temperature control confound examination, so assessment waits at least 72 hours and combines several tools. Absent movement under sedatives is uninformative. An early normal scan does not guarantee recovery. Age and arrest duration alone are not grounds for withdrawal.",
    "id": 89
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 55-year-old man with a left ventricular assist device is unresponsive after hernia repair; no pulse is felt, which is his baseline; what is the first step?",
    "options": {
      "A": "Start chest compressions at once because an absent pulse confirms cardiac arrest",
      "B": "Attach pads and cardiovert at once because the absent pulse implies a shockable rhythm.",
      "C": "Give epinephrine 1 mg and repeat every 3 to 5 minutes until a palpable pulse returns",
      "D": "Assess perfusion, capnography and Doppler pressure while checking device power and connections"
    },
    "answer": "D",
    "explanation": "A pulse is often absent with a continuous-flow device, so perfusion and device function guide the decision, with compressions if perfusion is inadequate and the device cannot be restored. Automatic compressions, shocks without rhythm analysis or repeated epinephrine skip the diagnosis and can cause harm.",
    "id": 90
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 61-year-old man, 4 hours after thyroidectomy, is anxious, sitting forward and has a swollen neck with stridor and SpO2 89 percent; what should be done first?",
    "options": {
      "A": "Give nebulized racemic epinephrine with dexamethasone and recheck the neck after 30 minutes",
      "B": "Obtain a contrast computed tomography scan of the neck to define the collection and its source",
      "C": "Open the wound at the bedside to evacuate the clot and call the surgeon",
      "D": "Sedate with midazolam to reduce anxiety and lower the respiratory effort"
    },
    "answer": "C",
    "explanation": "An expanding neck hematoma with airway compromise needs immediate decompression with surgical help summoned. Nebulized epinephrine does not remove the compressing clot. Imaging moves an unstable patient and wastes time. Sedation can cause complete airway loss in a patient relying on effort.",
    "id": 91
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 70-year-old woman after colectomy has a TOF ratio of 0.6 at the end of surgery with 4 twitches, and received rocuronium; what is the best next step?",
    "options": {
      "A": "Give sugammadex 2 mg/kg, then confirm a TOF ratio of at least 0.9 before extubating her",
      "B": "Extubate now, since 4 visible twitches on the monitor show adequate return of muscle strength",
      "C": "Give neostigmine 5 mg without an antimuscarinic and extubate after waiting 3 additional minutes",
      "D": "Give midazolam and continue ventilation until spontaneous recovery without monitoring"
    },
    "answer": "A",
    "explanation": "A ratio below 0.9 is residual block, and with 4 twitches present sugammadex 2 mg/kg reverses it quickly, followed by confirmation. Visible twitches do not show a safe ratio. Neostigmine needs more time and an antimuscarinic. Sedating without monitoring adds risk and offers no guide to recovery.",
    "id": 92
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 68-year-old woman after 9 hours of prone spine surgery has facial edema and a cuff leak of 60 mL with tidal volume 450 mL; what is the best plan?",
    "options": {
      "A": "Extubate immediately, since a small leak indicates a well-fitted tube and a low risk of problems",
      "B": "Perform a tracheostomy today because a low leak predicts permanent obstruction",
      "C": "Give a corticosteroid, delay extubation, reassess leak and plan airway-skilled help",
      "D": "Deflate the cuff and increase tidal volume enough to compensate for the measured leak"
    },
    "answer": "C",
    "explanation": "A low leak suggests laryngeal swelling, so steroids at least 4 hours before, elevation and reassessment are sensible. The leak does not indicate a safe airway. Tracheostomy is premature for likely reversible edema. Permanent cuff deflation invites aspiration and poor ventilation.",
    "id": 93
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 56-year-old man with obesity and sleep apnea is extubated after bariatric surgery; which strategy best lowers his risk of reintubation?",
    "options": {
      "A": "Lie him flat with 2 L nasal oxygen and check saturation every 4 hours",
      "B": "Start positive airway pressure or high-flow oxygen at once, sitting upright",
      "C": "Start noninvasive support only if oxygen saturation falls below 90 percent.",
      "D": "Give scheduled long-acting opioids through the night to improve his sleep"
    },
    "answer": "B",
    "explanation": "Prophylactic positive pressure or high-flow oxygen with head elevation reduces collapse and failure, after confirming surgical limits. Lying flat worsens airway obstruction. Waiting for severe hypercapnia is rescue that comes too late. Long-acting sedating opioids depress breathing.",
    "id": 94
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 48-year-old woman using a hormonal contraceptive receives sugammadex after hysterectomy; which instruction belongs in her discharge note?",
    "options": {
      "A": "No change in contraception is needed because sugammadex is cleared within 1 hour",
      "B": "Stop the contraceptive for good, since sugammadex damages the liver enzymes handling hormones",
      "C": "Restart the contraceptive at a double dose for 2 weeks after surgery",
      "D": "Use an additional nonhormonal contraceptive method for the next 7 days"
    },
    "answer": "D",
    "explanation": "Sugammadex can bind progestogens and reduce effect, so a backup method is advised for 7 days. Its short plasma effect does not remove the advice. Permanent cessation and liver damage are incorrect. Doubling the dose is not a recommended remedy.",
    "id": 95
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 73-year-old man, 30 minutes after extubation, has severe paradoxical breathing and no air entry with crowing efforts after suctioning; what is first?",
    "options": {
      "A": "Jaw thrust with continuous positive pressure and 100 percent oxygen, then propofol if needed",
      "B": "Insert a nasogastric tube to decompress the distended stomach before attempting to support the breathing",
      "C": "Give furosemide 80 mg intravenously and observe whether the breathing pattern improves over 20 minutes",
      "D": "Give naloxone 0.4 mg, assuming the airway obstruction is opioid related."
    },
    "answer": "A",
    "explanation": "This is laryngospasm, treated with jaw thrust, positive pressure, oxygen and deeper anesthesia, with succinylcholine if it persists. A gastric tube may worsen it. Furosemide does not open closed cords. Naloxone does not relieve laryngospasm and withholding oxygen is dangerous.",
    "id": 96
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 59-year-old man cannot be intubated after 3 attempts and cannot be oxygenated with a supraglottic device after neck surgery; what is the next action?",
    "options": {
      "A": "Continue repeated direct laryngoscopy with progressively larger blades for 5 minutes",
      "B": "Wake him fully and wait for spontaneous breathing to resume on its own",
      "C": "Give more succinylcholine and retry mask ventilation while awaiting anesthesia help",
      "D": "Perform immediate front-of-neck access using a scalpel, a bougie and a small cuffed tube"
    },
    "answer": "D",
    "explanation": "Cannot intubate, cannot oxygenate calls for immediate surgical airway. More laryngoscopy adds trauma and time without oxygen. Waking a hypoxemic patient is not possible quickly enough. More relaxant does not restore oxygenation when the airway is obstructed.",
    "id": 97
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 67-year-old woman, 1 day after esophagectomy, coughs with sips of water and has a wet voice after extubation; what is the appropriate step?",
    "options": {
      "A": "Advance to a full liquid diet so that swallowing muscles regain strength",
      "B": "Keep her nothing by mouth and arrange swallow and vocal cord evaluation",
      "C": "Insert a new nasogastric tube blindly at the bedside to deliver feeds",
      "D": "Start broad antibiotics for presumed pneumonia and allow oral intake as desired"
    },
    "answer": "B",
    "explanation": "Coughing and wet voice after esophageal surgery suggest aspiration and possible nerve injury, so oral intake stops pending assessment. Advancing diet worsens aspiration. Blind tube passage can disrupt the anastomosis. Antibiotics alone miss the swallowing problem and permit continued aspiration.",
    "id": 98
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 54-year-old man with wired jaws after facial surgery develops vomiting and desaturation; which preparation is most relevant to his rescue?",
    "options": {
      "A": "Apply a tight-fitting face mask and increase oxygen flow to overcome the obstruction of the airway",
      "B": "Wait for the surgeon to arrive before touching the wires or suctioning",
      "C": "Cut the designated wires with bedside cutters, suction and secure the airway",
      "D": "Give an antiemetic and reassess the saturation after 20 minutes of observation"
    },
    "answer": "C",
    "explanation": "Vomiting with wired jaws threatens aspiration, so releasing the fixation and suctioning are immediate, with airway control. A tight mask traps vomit. Waiting delays relief. An antiemetic alone does not treat present aspiration or hypoxemia.",
    "id": 99
  },
  {
    "domain": "respiratory",
    "chapter": 10,
    "question": "A 35-week pregnant patient needs reintubation after an abdominal operation; which preparation is most appropriate?",
    "options": {
      "A": "Position her flat on the back and use a large tube for better airflow",
      "B": "Delay intubation until an obstetric team has completed a full fetal assessment",
      "C": "Use deep sedation without paralysis and ventilate with large breaths by mask",
      "D": "Use an experienced operator, smaller tube, left uterine displacement and rapid preparation"
    },
    "answer": "D",
    "explanation": "Pregnancy brings airway edema, aspiration risk and rapid desaturation, so skill, smaller tube and displacement matter. Flat positioning compresses the vena cava. Delay endangers mother and fetus. Mask ventilation with large breaths without paralysis raises aspiration risk and worsens conditions.",
    "id": 100
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 72-year-old man with COPD, 6 hours after hip repair, is drowsy, SpO2 98 percent on 8 L, and arterial gas shows pH 7.22 with PaCO2 78; what is best?",
    "options": {
      "A": "Increase oxygen to 15 L by nonrebreather mask and recheck the oxygen saturation every hour through the night",
      "B": "Give intravenous furosemide 80 mg and observe for 4 hours before changing oxygen delivery",
      "C": "Lower oxygen to a target of 88 to 92 percent and start bilevel ventilation with close review",
      "D": "Administer intravenous lorazepam to treat agitation and improve his sleep"
    },
    "answer": "C",
    "explanation": "Hypercapnic acidosis with high saturation calls for controlled oxygen and bilevel support with close reassessment. More oxygen worsens retention. Furosemide does not correct ventilation failure without edema. Lorazepam depresses breathing further and would be dangerous in a drowsy retaining patient.",
    "id": 101
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 64-year-old woman after colectomy is on high-flow oxygen at FiO2 0.60 with SpO2 90 percent and respiratory rate 36; what does the ROX index suggest?",
    "options": {
      "A": "A value of 8.0, predicting success and allowing transfer to routine ward monitoring overnight without review",
      "B": "A value of 4.2, indicating high risk that warrants close review and planning for escalation",
      "C": "A value of 12.5, showing that high-flow oxygen can be weaned now",
      "D": "A value of 1.5, which makes immediate intubation mandatory before any further bedside review"
    },
    "answer": "B",
    "explanation": "Ninety divided by 0.60 is 150, and 150 divided by 36 gives about 4.2, below 4.88 and near the failure range, so reassess closely and plan escalation. The other values are miscalculations that would falsely reassure or compel action.",
    "id": 102
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 58-year-old man, 2 days after esophagectomy, becomes hypoxemic; a chest tube now drains greenish turbid fluid and he is febrile; what is the priority?",
    "options": {
      "A": "Start bilevel ventilation at high pressures to recruit the collapsed lung quickly",
      "B": "Clamp the chest tube to reduce fluid loss and recheck in 6 hours",
      "C": "Treat as simple atelectasis with incentive spirometry and routine physiotherapy",
      "D": "Call the surgeon urgently for a suspected leak, send cultures and arrange imaging without delay"
    },
    "answer": "D",
    "explanation": "Turbid bile-like drainage with fever indicates leak until proven otherwise. High positive pressure may stress the anastomosis. Clamping traps infected fluid. Spirometry does not address a leak and delays source control.",
    "id": 103
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 67-year-old woman on postoperative day 1 has a respiratory rate of 6, sedation score high and pinpoint pupils after morphine by patient-controlled analgesia; what is best?",
    "options": {
      "A": "Titrate naloxone in 0.04 mg steps, support breathing and stop the opioid",
      "B": "Give naloxone 2 mg as a rapid push and resume the analgesia pump at the same settings",
      "C": "Apply 2 L nasal oxygen and recheck her oxygen saturation after the next scheduled opioid dose",
      "D": "Start a CPAP mask and allow the opioid pump to continue while observing"
    },
    "answer": "A",
    "explanation": "Small naloxone increments restore ventilation while limiting withdrawal and pain, with support and opioid stopped. A large push causes abrupt withdrawal and resuming the pump repeats the harm. Oxygen alone masks hypoventilation. CPAP does not treat central depression.",
    "id": 104
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 76-year-old man needing urgent warfarin reversal before surgery receives 3 units of plasma, then develops hypertension, raised neck veins and B-lines; what is the most likely cause?",
    "options": {
      "A": "Transfusion-related acute lung injury, treated with further plasma and repeated fluid boluses as needed",
      "B": "Pulmonary embolism, treated with immediate full-dose fibrinolytic therapy given at the bedside",
      "C": "Transfusion-associated circulatory overload, treated with diuretic and slower rates",
      "D": "Aspiration pneumonia, treated with broad antibiotics and more intravenous fluid"
    },
    "answer": "C",
    "explanation": "Hypertension, venous distension and interstitial fluid after plasma indicate volume overload, treated with diuresis. TRALI usually presents with hypotension and is not treated with more plasma. Embolism does not cause B-lines. Pneumonia does not develop this abruptly and fluid worsens the picture.",
    "id": 105
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 45-year-old man with obesity and OSA uses CPAP at home and undergoes laparoscopic cholecystectomy; which order is most appropriate tonight?",
    "options": {
      "A": "Withhold CPAP until discharge, since positive pressure may raise the risk of surgical bleeding",
      "B": "Restart CPAP at home settings, elevate the head and monitor oximetry",
      "C": "Give extra intravenous opioid at bedtime to reduce snoring and improve sleep",
      "D": "Use 4 L nasal oxygen with spot checks in place of his CPAP."
    },
    "answer": "B",
    "explanation": "Home positive pressure with head elevation and monitoring is standard when no contraindication exists. Withholding it invites obstruction. Extra opioid depresses breathing. Flat positioning on oxygen without monitoring hides hypoventilation and worsens obstruction.",
    "id": 106
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 70-year-old woman, ventilated for 4 days after laparotomy, has new fever, purulent secretions and a right lower lobe infiltrate, with nasal MRSA screen negative; what is the plan?",
    "options": {
      "A": "Give oral amoxicillin for 3 days without sending cultures, since her symptoms appear fairly mild",
      "B": "Give vancomycin and fluconazole for 21 days and continue them whatever cultures later show",
      "C": "Hold antibiotics until a repeat radiograph confirms worsening after 48 hours",
      "D": "Culture the lower airway, start antipseudomonal cover and review at 48 hours"
    },
    "answer": "D",
    "explanation": "Probable ventilator-associated pneumonia needs cultures and empirical broad gram-negative coverage, with review and a short course. Oral amoxicillin is inadequate. Long vancomycin and antifungal therapy is unsupported with a negative screen. Delaying therapy worsens outcome.",
    "id": 107
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 66-year-old man 6 hours after a right internal jugular line has sudden hypotension, hypoxemia and no right-sided lung sliding; what is the next step?",
    "options": {
      "A": "Decompress the right chest at the 4th or 5th intercostal space, then place a tube",
      "B": "Order a CT scan of the chest and abdomen before treating any finding",
      "C": "Start a norepinephrine infusion and reassess after 30 minutes without decompression",
      "D": "Remove the central line and apply a firm dressing while watching oximetry"
    },
    "answer": "A",
    "explanation": "This is likely tension pneumothorax after line placement, needing immediate decompression. CT delays life-saving treatment. Vasopressor alone does not release trapped gas. Removing the line does not treat the pneumothorax and loses access.",
    "id": 108
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 59-year-old woman, 3 days after knee arthroplasty, has sudden dyspnea, SpO2 87 percent, clear lungs and a dilated right ventricle; what is most likely?",
    "options": {
      "A": "Atelectasis, which is treated with incentive spirometry and mobilization alone",
      "B": "Pulmonary edema, which is treated with repeated intravenous furosemide doses",
      "C": "Pulmonary embolism, needing imaging and anticoagulation planned with the surgeon",
      "D": "Bronchospasm, which is treated with scheduled nebulizers and corticosteroid tablets"
    },
    "answer": "C",
    "explanation": "Sudden hypoxemia with clear lungs and right heart strain after arthroplasty indicates embolism. Atelectasis and edema would show lung findings and would not strain the right ventricle abruptly. Bronchospasm usually causes wheeze and does not explain the ventricular change.",
    "id": 109
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 68-year-old frail woman on NIV for hypoxemia after abdominal surgery is now drowsy, with tidal volumes high and rising carbon dioxide at 1 hour; what is best?",
    "options": {
      "A": "Increase the sedative infusion so that she tolerates the mask comfortably for longer periods overnight",
      "B": "Prepare skilled intubation and tell the surgeon about the change",
      "C": "Continue the same settings for another 6 hours before repeating a blood gas and reassessing",
      "D": "Switch to 2 L nasal cannula oxygen to allow a period of rest"
    },
    "answer": "B",
    "explanation": "Drowsiness, high effort and rising carbon dioxide mark NIV failure, so timely intubation is safer than delay. Sedation worsens depression and aspiration risk. Waiting allows collapse. Low-flow oxygen removes support when she needs more.",
    "id": 110
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 62-year-old man, 175 cm tall and weighing 120 kg, arrives after bowel surgery on a tidal volume of 800 mL; what is the best change?",
    "options": {
      "A": "Reduce tidal volume to about 420 to 560 mL using predicted weight",
      "B": "Keep 800 mL, since his actual body weight of 120 kg needs large breaths to ventilate",
      "C": "Increase to 900 mL and lower the respiratory rate to protect his diaphragm from fatigue",
      "D": "Change to a tidal volume of 200 mL to minimize any stretch on the lungs"
    },
    "answer": "A",
    "explanation": "His predicted body weight is about 71 kg, so 6 to 8 mL/kg gives roughly 420 to 560 mL. Using actual weight overdistends lung that has not grown with fat. Larger volumes raise injury risk. A 200 mL breath is mostly dead space and would cause severe hypercapnia.",
    "id": 111
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 55-year-old woman with septic ARDS has P/F 110 on FiO2 0.80, PEEP 10, plateau 34 cm of water and tidal volume 7 mL/kg; what is first?",
    "options": {
      "A": "Raise tidal volume to 9 mL/kg to lower carbon dioxide and improve oxygen",
      "B": "Perform a 2 minute recruitment maneuver at 45 cm of water hourly",
      "C": "Lower tidal volume toward 6 mL/kg or less, then reassess plateau pressure, pH and hemodynamics",
      "D": "Change to FiO2 1.0 and leave the remaining settings unchanged overnight"
    },
    "answer": "C",
    "explanation": "Plateau above 30 with high volume calls for volume reduction. Larger breaths worsen injury. Repeated prolonged recruitment is associated with harm and hypotension. Raising oxygen alone ignores the pressure problem and adds exposure to high oxygen.",
    "id": 112
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 68-year-old man, 4 days after pancreatic surgery, has moderate ARDS with P/F 120 on FiO2 0.70 and PEEP 12 despite protective ventilation; what is next?",
    "options": {
      "A": "Stop PEEP to improve venous return and raise the blood pressure quickly",
      "B": "Arrange prone positioning for at least 16 hours a day after discussing the wound with the surgeon",
      "C": "Give a single 30 minute prone session, then return him supine for the rest of the day",
      "D": "Switch to high-frequency oscillation as the routine first rescue therapy now"
    },
    "answer": "B",
    "explanation": "P/F below 150 favors prolonged prone positioning with the surgeon agreeing on wound support. Removing PEEP collapses lung and worsens oxygenation. A brief session gives little benefit. Oscillation is not recommended for routine use.",
    "id": 113
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A ventilated 70-year-old man suddenly desaturates with high peak and plateau pressures and hypotension after a central line attempt; what is the priority?",
    "options": {
      "A": "Hand ventilate, assess for tension pneumothorax and decompress if present",
      "B": "Increase PEEP to 18 cm of water and recheck the saturation and blood pressure after 15 minutes",
      "C": "Administer furosemide 40 mg and await a diuresis before further examination",
      "D": "Give a neuromuscular blocker and continue the same settings without change"
    },
    "answer": "A",
    "explanation": "Rising both pressures with hypotension after line placement suggests tension pneumothorax, requiring immediate assessment and decompression. More PEEP worsens it. Diuretics and paralysis do not treat trapped pleural gas and delay life-saving action.",
    "id": 114
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 64-year-old woman with COPD is ventilated after surgery; her expiratory flow does not return to zero and blood pressure is falling; what is best?",
    "options": {
      "A": "Raise the respiratory rate to 30 to clear more carbon dioxide and correct the acidosis quickly",
      "B": "Add a long inspiratory pause and increase tidal volume to 10 mL/kg PBW to recruit lung",
      "C": "Give a 1 L crystalloid bolus and leave the ventilator settings unchanged",
      "D": "Disconnect briefly if unstable, then reduce rate and volume and lengthen expiration"
    },
    "answer": "D",
    "explanation": "Gas trapping with hypotension needs time to exhale. A higher rate and larger volume worsen auto-PEEP. A fluid bolus may raise pressure briefly but does not treat the cause.",
    "id": 115
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 48-year-old man with severe ARDS, double triggering and stacked breaths despite deep sedation, delivers 12 mL/kg per effort; what is the most reasonable step?",
    "options": {
      "A": "Lower the sedative to allow him to choose a more comfortable volume on his own effort",
      "B": "Consider brief neuromuscular blockade with adequate sedation in place",
      "C": "Raise the set tidal volume to match the volume the patient is demanding",
      "D": "Start a recruitment maneuver to stop the patient from triggering the ventilator"
    },
    "answer": "B",
    "explanation": "Stacked breaths cause high volumes, and after comfort and settings are optimized, paralysis can protect the lung in severe disease. Lowering sedation may increase effort. Matching the demanded volume enshrines injury. Recruitment does not stop triggering.",
    "id": 116
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 32-week pregnant patient with ARDS has PaO2 62 mm Hg on FiO2 0.60 and PEEP 10; what target is most appropriate?",
    "options": {
      "A": "Accept a PaO2 of 55 to 60 mm Hg, as for other adults with ARDS.",
      "B": "Permit a carbon dioxide of 70 mm Hg to allow very small tidal volumes",
      "C": "Raise PaO2 to 70 mm Hg or higher with obstetric input",
      "D": "Stop all PEEP because positive pressure reduces the blood flow to the uterus"
    },
    "answer": "C",
    "explanation": "Fetal oxygen delivery supports a maternal PaO2 of at least 70. Accepting lower values risks fetal hypoxemia. Marked hypercapnia is poorly tolerated in pregnancy. Removing PEEP worsens oxygenation and does not protect the fetus.",
    "id": 117
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 75-year-old man, 3 days after colon surgery, has bilateral opacities, P/F 180 and a new fever with abdominal distension; what is the most important action?",
    "options": {
      "A": "Raise PEEP, start broad antibiotics and image the abdomen only if lactate rises.",
      "B": "Treat as cardiac edema with diuretics and restrict further testing for now",
      "C": "Begin ECMO referral before assessing the abdomen or the fluid balance",
      "D": "Image and control an intra-abdominal source with the surgeon"
    },
    "answer": "D",
    "explanation": "New lung injury with fever and distension after colon surgery suggests a leak, which must be controlled. Deferring investigation allows sepsis to progress. Assuming edema misses infection. ECMO referral is premature at this severity and ignores the cause.",
    "id": 118
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 41-year-old woman with severe ARDS has P/F 65 for 8 hours despite protective ventilation, prone sessions and paralysis; what should happen now?",
    "options": {
      "A": "Continue current care for another 5 days before seeking any outside advice on extracorporeal options",
      "B": "Contact an ECMO center now, reviewing bleeding risk with the surgeon",
      "C": "Increase tidal volume to 10 mL/kg to improve gas exchange quickly",
      "D": "Stop sedation and paralysis to see whether spontaneous breathing corrects it"
    },
    "answer": "B",
    "explanation": "This meets commonly used thresholds for extracorporeal support, and early referral matters. Waiting 5 days risks organ failure and loses benefit. Large volumes injure the lung. Stopping sedation and paralysis in this state risks severe hypoxemia and injury.",
    "id": 119
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A ventilated 66-year-old man with septic shock resolved for 24 hours is 7 L positive and P/F is 160; what is the best approach?",
    "options": {
      "A": "Continue maintenance fluid at 125 mL per hour to protect his kidneys from a second injury",
      "B": "Give albumin boluses every 6 hours to support plasma volume while the lung findings persist",
      "C": "Diurese carefully to daily targets, monitoring perfusion and kidneys",
      "D": "Start high-dose furosemide to remove the full 7 L within 12 hours."
    },
    "answer": "C",
    "explanation": "After shock resolves, conservative fluid strategy with diuretics improves ventilator time. Continued maintenance fluid adds to edema. Routine albumin boluses expand volume without a clear need. Stopping necessary drugs causes harm; concentrate them instead.",
    "id": 120
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "On day 3 after emergency colectomy, a 68-year-old man meets safety criteria on FiO2 0.40, PEEP 5 and no vasopressors. What is the best next step?",
    "options": {
      "A": "Reduce the set ventilator rate by 2 breaths every few hours through tomorrow.",
      "B": "Wait until the chest radiograph clears and the white cell count returns to normal.",
      "C": "Perform a 30-minute spontaneous breathing trial on low pressure support today.",
      "D": "Proceed to percutaneous tracheostomy because abdominal surgery predicts a prolonged ventilator course."
    },
    "answer": "C",
    "explanation": "A direct 30-minute breathing trial shows whether he can breathe unaided now. Stepwise rate reduction is slower at finding readiness. Waiting for a clear film and normal white count adds ventilator days without a safety gain. Tracheostomy on day 3 is premature when he has not yet had a trial.",
    "id": 121
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A 79-year-old woman with ejection fraction 30 percent fails a trial after aortic surgery with hypertension, crackles, new B-lines and positive fluid balance. What is most likely?",
    "options": {
      "A": "Weaning-induced pulmonary edema as positive pressure support is withdrawn.",
      "B": "Residual neuromuscular blockade causing weak breaths and a poor cough after anesthesia.",
      "C": "Central apnea from accumulated opioid metabolites depressing the brainstem respiratory drive.",
      "D": "Upper airway edema causing obstruction around the endotracheal tube during the breathing trial."
    },
    "answer": "A",
    "explanation": "Hypertension, crackles and new B-lines during withdrawal of support in a weak ventricle indicate cardiogenic edema, treated with diuresis and afterload control. Residual blockade gives weakness without new lung water. Opioid effect produces slow breathing and sedation. Airway edema cannot obstruct while the tube is in place.",
    "id": 122
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A 45-year-old man ventilated 6 days after facial trauma repair has passed a breathing trial. Cuff deflation produces almost no leak. What should be done?",
    "options": {
      "A": "Extubate now and begin nebulized epinephrine if stridor appears during the following hour.",
      "B": "Arrange tracheostomy today because an absent cuff leak proves fixed narrowing of the airway.",
      "C": "Replace the endotracheal tube with a smaller one and repeat the leak test immediately.",
      "D": "Give corticosteroid at least 4 hours beforehand, then extubate with airway backup ready."
    },
    "answer": "D",
    "explanation": "Corticosteroid given hours before extubation reduces edema-related stridor and reintubation in patients with a poor leak. Extubating first and treating stridor later accepts avoidable risk. A poor leak does not prove fixed stenosis, so immediate tracheostomy is excessive. Exchanging the tube risks losing a swollen airway.",
    "id": 123
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "Five days after percutaneous tracheostomy, an obese patient's tube comes out during turning. Saturation is 82 percent and oral intubation is possible. What is the best action?",
    "options": {
      "A": "Push the same tube firmly back through the stoma and resume ventilation at once.",
      "B": "Cover the stoma, ventilate from above and intubate orally beyond it.",
      "C": "Apply a nasal cannula and wait for the surgeon to reopen the tract at bedside.",
      "D": "Ventilate through a 6.0 tube pushed blindly into the stoma."
    },
    "answer": "B",
    "explanation": "A 5-day percutaneous tract is immature, so oxygenation from above with the stoma covered is safest. Blindly pushing the tube back risks a false passage and massive emphysema. A nasal cannula with waiting does not ventilate a hypoxemic patient. A suction catheter cannot serve as a ventilating airway.",
    "id": 124
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "Ten days after tracheostomy, a patient has 30 mL of bright blood from the stoma that stops spontaneously. Vital signs are normal. What is the priority?",
    "options": {
      "A": "Urgent surgical evaluation for a tracheo-innominate artery fistula.",
      "B": "Reinforce the dressing, repeat hemoglobin in 6 hours and continue routine suctioning.",
      "C": "Deflate the cuff fully to relieve mucosal pressure and observe for further bleeding.",
      "D": "Change the tracheostomy tube at the bedside to inspect the tract for granulation."
    },
    "answer": "A",
    "explanation": "Bleeding after 48 hours in this window may be a sentinel bleed from an arterial fistula and needs urgent surgical assessment. Dressing and serial hemoglobin wait for a catastrophe. Deflating the cuff removes possible compression and allows aspiration. A bedside tube change can dislodge clot without proximal control.",
    "id": 125
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A ventilated patient with a new tracheostomy is to try a speaking valve. Saturation and hemodynamics are stable. What must happen before the valve is applied?",
    "options": {
      "A": "Inflate the cuff to 30 cm H2O so that no air escapes upward.",
      "B": "Deflate the cuff only halfway to limit aspiration.",
      "C": "Deflate the cuff fully and confirm a patent upper airway.",
      "D": "Change to a fenestrated cuffed tube and leave the cuff inflated overnight."
    },
    "answer": "C",
    "explanation": "A one-way valve allows inspiration through the tube and forces exhalation through the larynx, so the cuff must be down and the upper airway open. An inflated cuff traps gas and can cause arrest, whether or not the tube is fenestrated. Removing humidification thickens secretions and does nothing for exhalation.",
    "id": 126
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A patient who had total laryngectomy 2 days ago becomes hypoxemic with noisy breathing through the neck stoma. Where should oxygen and rescue ventilation be directed?",
    "options": {
      "A": "To the face by bag and mask while the stoma is covered firmly with gauze.",
      "B": "To the mouth with a supraglottic airway, followed by oral intubation if needed.",
      "C": "To the face and nose with high-flow oxygen until the surgeon arrives.",
      "D": "To the neck stoma only, after checking and clearing any tube or blockage there."
    },
    "answer": "D",
    "explanation": "After total laryngectomy the trachea ends at the neck, so only the stoma reaches the lungs. Bag-mask ventilation of the face with the stoma covered blocks the sole airway. Supraglottic devices and oral intubation cannot reach the trachea. Facial high-flow oxygen delivers nothing to the lungs.",
    "id": 127
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A 72-year-old man with COPD and obesity passes a trial after laparotomy. His PaCO2 is 52 mm Hg, matching baseline. What extubation plan is best?",
    "options": {
      "A": "Extubate to room air and apply noninvasive ventilation once distress is established.",
      "B": "Extubate directly to preventive noninvasive ventilation with close observation.",
      "C": "Keep him intubated until the PaCO2 falls below 40 mm Hg on two samples.",
      "D": "Extubate to a simple face mask at 10 L per minute and recheck tomorrow."
    },
    "answer": "B",
    "explanation": "He is high risk, and preventive noninvasive ventilation lowers reintubation in hypercapnic patients. Waiting for established distress turns prevention into less effective rescue. Demanding a PaCO2 below 40 ignores his chronic baseline. Uncontrolled high oxygen without ventilatory support can worsen hypercapnia and delays recognition.",
    "id": 128
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A patient 4 hours after liver resection has a respiratory rate of 32, weak head lift and small tidal volumes. Rocuronium was given late. What comes first?",
    "options": {
      "A": "Start a furosemide infusion and repeat the breathing trial after several hours.",
      "B": "Begin propofol at a higher rate and schedule a tracheostomy discussion tomorrow.",
      "C": "Increase pressure support and record the event as a failed breathing trial.",
      "D": "Measure the train-of-four ratio and give sugammadex if residual block is present."
    },
    "answer": "D",
    "explanation": "Weakness soon after late rocuronium suggests residual blockade, confirmed quantitatively and reversed with sugammadex. Furosemide addresses edema for which there is no evidence. Deeper sedation and tracheostomy planning ignore a reversible cause. Raising pressure support may comfort him but leaves the diagnosis unmade.",
    "id": 129
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A tracheostomy patient on the ventilator has high airway pressure and desaturation. The inner cannula is out, but a suction catheter will not pass. What is next?",
    "options": {
      "A": "Deflate the cuff, continue oxygen to face and stoma, and remove the tube if unimproved.",
      "B": "Increase inspiratory pressure until the delivered tidal volume returns to the previous value.",
      "C": "Replace the inner cannula and resume ventilation while observing.",
      "D": "Order a portable chest radiograph and wait for it before touching the airway."
    },
    "answer": "A",
    "explanation": "A catheter that will not pass means the tube is blocked or displaced, so cuff deflation and then removal restore an airway. Higher pressure through a displaced tube causes emphysema. Saline instillation does not relieve a displaced tube and wastes time. A radiograph delays treatment of an immediately life-threatening obstruction.",
    "id": 130
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "A 64-year-old woman arrives after open resection of ovarian cancer, hemostasis secure and creatinine clearance 70 mL per minute. What prophylaxis plan is best?",
    "options": {
      "A": "Compression sleeves alone until she walks independently, then aspirin until the clinic visit.",
      "B": "Enoxaparin 40 mg daily with compression, continued for about 4 weeks after the operation.",
      "C": "Unfractionated heparin by therapeutic infusion for 7 days, then stop at discharge.",
      "D": "Enoxaparin 40 mg daily while in intensive care, stopping on transfer to the ward."
    },
    "answer": "B",
    "explanation": "High-risk cancer surgery of the pelvis justifies combined prophylaxis extended to about 4 weeks. Sleeves with aspirin give inadequate drug protection. A therapeutic infusion without thrombosis causes needless bleeding. Stopping on ward transfer leaves the period of continuing risk uncovered.",
    "id": 131
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "Three hours after hip fracture repair, a ventilated 81-year-old becomes hypotensive with a falling end-tidal carbon dioxide. Hemoglobin is stable. What is the best immediate test?",
    "options": {
      "A": "D-dimer assay, proceeding to imaging if the value is markedly raised.",
      "B": "Formal ventilation-perfusion scanning in nuclear medicine after transfer from the unit.",
      "C": "Repeat troponin in 6 hours before deciding whether to image the heart.",
      "D": "Bedside echocardiography to assess the right ventricle, together with leg vein ultrasound."
    },
    "answer": "D",
    "explanation": "An unstable patient needs a bedside test now, and echocardiography shows acute right ventricular strain while excluding other causes. D-dimer is raised after surgery regardless. A nuclear scan requires transport of an unstable patient. Delayed troponin neither diagnoses embolism nor guides immediate care.",
    "id": 132
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "On day 6 after cardiac surgery, platelets fall from a recovered 190,000 to 70,000 on subcutaneous heparin, with a new cold foot. What is next?",
    "options": {
      "A": "Stop all heparin and start argatroban while sending heparin antibody testing.",
      "B": "Change to enoxaparin and repeat the platelet count the following morning.",
      "C": "Stop heparin, begin warfarin 10 mg tonight and await the antibody result.",
      "D": "Transfuse platelets to above 100,000 and continue heparin for the ischemic foot."
    },
    "answer": "A",
    "explanation": "Timing, a large fall and new thrombosis indicate likely heparin-induced thrombocytopenia, so all heparin stops and a non-heparin anticoagulant starts immediately. Enoxaparin cross-reacts. Early warfarin risks limb gangrene. Platelet transfusion with continued heparin may worsen thrombosis.",
    "id": 133
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "Ten days after craniotomy, a patient develops femoral vein thrombosis. A new hematoma on today's head scan makes anticoagulation unsafe. What is most appropriate?",
    "options": {
      "A": "Begin a full-dose heparin infusion with a bolus and repeat head imaging tomorrow.",
      "B": "Give alteplase through a catheter into the thrombosed vein to clear clot quickly.",
      "C": "Place a retrievable vena cava filter and set a date to reassess anticoagulation.",
      "D": "Apply compression sleeves to the affected leg and repeat ultrasound in 2 weeks."
    },
    "answer": "C",
    "explanation": "Acute proximal thrombosis with a true contraindication to anticoagulation is the clear indication for a retrievable filter with planned review. A heparin bolus and local thrombolytic risk fatal intracranial bleeding. Compressing a limb with acute thrombosis may dislodge clot and gives no protection.",
    "id": 134
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "A 58-year-old man, day 2 after gastrectomy, has confirmed saddle embolus, pressure 76/50 mm Hg despite norepinephrine. Which reperfusion approach is most reasonable?",
    "options": {
      "A": "Give half-dose systemic alteplase, 50 mg, over 2 hours.",
      "B": "Catheter-based thrombectomy or surgical embolectomy, with extracorporeal support available if needed.",
      "C": "Anticoagulation alone with reassessment of the right ventricle after 24 hours of treatment.",
      "D": "Start a heparin infusion and place a retrievable vena cava filter."
    },
    "answer": "B",
    "explanation": "High-risk embolism needs reperfusion, and recent gastric surgery favors catheter or surgical removal with mechanical support as backup. Systemic full-dose thrombolysis carries major bleeding risk that cannot be dismissed. Anticoagulation alone is inadequate in refractory shock. A filter does nothing for existing pulmonary clot.",
    "id": 135
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "A patient with intermediate-risk embolism has pressure 108/70 mm Hg and heart rate 110. The nurse asks for the hemodynamic plan. Which is correct?",
    "options": {
      "A": "Give 3 L of crystalloid quickly to raise the filling of the right ventricle.",
      "B": "Start a nitroprusside infusion to lower pulmonary and systemic vascular resistance together.",
      "C": "Intubate electively now so that oxygenation is secure before any deterioration occurs.",
      "D": "Limit fluid, anticoagulate, monitor closely and define triggers for rescue reperfusion."
    },
    "answer": "D",
    "explanation": "A stable patient with strain needs anticoagulation, restrained fluid, close observation and agreed rescue triggers. Large volumes dilate the right ventricle and worsen shock. A systemic vasodilator drops pressure and coronary perfusion. Elective intubation can precipitate collapse through loss of venous return.",
    "id": 136
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "A woman with a BMI of 46 and normal kidneys is in intensive care after revision bariatric surgery. Which prophylactic regimen is most appropriate?",
    "options": {
      "A": "Enoxaparin 40 mg every 12 hours with intermittent pneumatic compression sleeves.",
      "B": "Enoxaparin 20 mg once daily with compression sleeves to limit wound bleeding.",
      "C": "Unfractionated heparin 5,000 units once daily without any mechanical compression device.",
      "D": "Fondaparinux 7.5 mg once daily until she is walking without any assistance."
    },
    "answer": "A",
    "explanation": "Severe obesity usually needs higher prophylactic dosing, such as enoxaparin 40 mg twice daily, combined with compression. A 20 mg dose underdoses her markedly. Heparin once daily is too infrequent. Fondaparinux 7.5 mg is a treatment dose, not prophylaxis.",
    "id": 137
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "After pancreatic surgery, a patient on therapeutic UFH has a creatinine clearance of 20 mL per minute and may return to theater. Why keep UFH?",
    "options": {
      "A": "It does not cause thrombocytopenia, which removes the need for platelet monitoring.",
      "B": "It is given once daily and reaches a stable level without any laboratory testing.",
      "C": "It can be stopped quickly, is reversible with protamine and does not depend on kidneys.",
      "D": "It dissolves existing thrombus faster than low molecular weight heparin can manage."
    },
    "answer": "C",
    "explanation": "A short half-life, protamine reversal and limited kidney dependence suit a patient who may need reoperation. Unfractionated heparin carries a higher thrombocytopenia risk than low molecular weight heparin. It needs infusion and laboratory monitoring. Neither agent actively dissolves clot.",
    "id": 138
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "A patient with a thoracic epidural receives once-daily prophylactic enoxaparin at 20:00. The team wishes to remove the catheter. What is the earliest acceptable time?",
    "options": {
      "A": "At 22:00, because prophylactic doses have no effect on neuraxial bleeding risk.",
      "B": "At 24:00, provided that the platelet count is above 50,000 that evening.",
      "C": "At 02:00, since a 6-hour interval applies to every heparin preparation.",
      "D": "At 08:00 the next morning, at least 12 hours after the last dose."
    },
    "answer": "D",
    "explanation": "Catheter removal should wait at least 12 hours after a prophylactic dose of low molecular weight heparin, with the next dose at least 4 hours after removal. Intervals of 2, 4 or 6 hours leave substantial anticoagulant activity and risk spinal hematoma.",
    "id": 139
  },
  {
    "domain": "hematology",
    "chapter": 14,
    "question": "A man develops popliteal thrombosis 5 days after knee surgery, his first event, with no cancer. What treatment duration should the transfer note state?",
    "options": {
      "A": "2 weeks, ending when the leg swelling has settled and he is walking.",
      "B": "3 months of anticoagulation, with a review date for the stopping decision.",
      "C": "12 months, because any thrombosis after surgery carries a high recurrence risk.",
      "D": "Indefinite treatment unless a thrombophilia screen later proves to be normal."
    },
    "answer": "B",
    "explanation": "A first thrombosis clearly provoked by surgery is usually treated for 3 months and then reviewed. Stopping at 2 weeks when swelling settles invites extension. Twelve months or indefinite therapy adds bleeding risk without benefit after a transient trigger, and screening rarely changes this.",
    "id": 140
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "Two hours after nephrectomy, a 66-year-old man on a beta blocker has pressure 88/60 mm Hg, heart rate 78 and empty drains. What is next?",
    "options": {
      "A": "Give repeated crystalloid boluses, since a normal heart rate argues against significant bleeding.",
      "B": "Lower the epidural rate and review the hemoglobin with tomorrow morning's laboratory tests.",
      "C": "Start a phenylephrine infusion and titrate it to a mean pressure of 75 mm Hg.",
      "D": "Suspect concealed bleeding: recheck blood tests, scan and call the surgeon."
    },
    "answer": "D",
    "explanation": "Beta blockade blunts tachycardia, and empty drains do not exclude retroperitoneal hemorrhage, so prompt assessment with surgical notification is needed. Serial crystalloid dilutes clotting factors and delays diagnosis. Adjusting an epidural and waiting until morning is unsafe. A vasoconstrictor alone masks ongoing loss.",
    "id": 141
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "After a long liver resection, a 70 kg patient is oozing diffusely. Temperature is 36.5 degrees, platelets 110,000 and fibrinogen 90 mg/dL. Best product?",
    "options": {
      "A": "A second apheresis platelet dose to bring the count above 200,000 promptly.",
      "B": "Cryoprecipitate or fibrinogen concentrate, followed by a repeat fibrinogen level.",
      "C": "Two units of red cells to raise hemoglobin and thereby restore normal clotting.",
      "D": "Recombinant activated factor VII before any other replacement is attempted in theater."
    },
    "answer": "B",
    "explanation": "Critically low fibrinogen is the clear defect and is replaced with cryoprecipitate or concentrate. The platelet count is already adequate for general bleeding. Red cells do not supply fibrinogen. Activated factor VII works poorly without fibrinogen and carries arterial thrombosis risk.",
    "id": 142
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "During massive transfusion, a patient with shock develops a prolonged QT interval and falling contractility. Ionized calcium is 0.8 mmol/L. What should be given?",
    "options": {
      "A": "Calcium chloride 1 g intravenously through a central line, then repeat ionized calcium measurement.",
      "B": "Magnesium sulfate 4 g rapidly, because calcium replacement worsens coagulation during hemorrhage.",
      "C": "Sodium bicarbonate 100 mEq, since raising the pH will increase the ionized calcium.",
      "D": "Potassium chloride 20 mEq, to protect the myocardium from the citrate in blood."
    },
    "answer": "A",
    "explanation": "Citrate has bound calcium, and replacement restores contractility and clotting. Magnesium does not correct the measured deficit, and calcium aids coagulation. Alkalinization lowers ionized calcium further. Potassium is dangerous during rapid transfusion, when hyperkalemia is already a risk.",
    "id": 143
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "A patient on apixaban needed emergency laparotomy and now bleeds from all surfaces. The last dose was 6 hours before surgery. What reversal is available?",
    "options": {
      "A": "Idarucizumab 5 g intravenously, repeated after 2 hours if oozing continues unchanged.",
      "B": "Vitamin K 10 mg intravenously with fresh frozen plasma given at 5 mL/kg.",
      "C": "Four-factor prothrombin complex concentrate, plus correction of other defects.",
      "D": "Protamine 50 mg slowly, then a heparinase viscoelastic test after 30 minutes."
    },
    "answer": "C",
    "explanation": "Prothrombin complex concentrate is the practical option for factor Xa inhibitor bleeding in the United States, alongside correction of other defects. Idarucizumab reverses only dabigatran. Vitamin K and small plasma volumes do not overcome an Xa inhibitor. Protamine neutralizes heparin.",
    "id": 144
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "A 76-year-old woman receiving her second red cell unit becomes breathless, hypertensive and hypoxemic with distended neck veins. What is the best response?",
    "options": {
      "A": "Slow the unit, give acetaminophen and continue to the end with hourly observations.",
      "B": "Stop the unit, give 500 mL of saline rapidly and start norepinephrine support.",
      "C": "Stop the unit, give epinephrine 0.5 mg intramuscularly and repeat after 5 minutes.",
      "D": "Stop the unit, give oxygen and furosemide, and notify blood bank."
    },
    "answer": "D",
    "explanation": "Hypertension, venous distension and hypoxemia indicate circulatory overload, treated by stopping, supporting and diuresis. Continuing with antipyretics ignores a serious reaction. Saline boluses and pressors worsen overload. Intramuscular epinephrine treats anaphylaxis, which would typically cause hypotension, wheeze or rash.",
    "id": 145
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "A trauma patient is 1 hour from injury, bleeding after damage control surgery, and has received no antifibrinolytic. What should be ordered?",
    "options": {
      "A": "Tranexamic acid 1 g over 10 minutes, then 1 g over the next 8 hours.",
      "B": "Tranexamic acid 1 g once tomorrow, after the planned second operation is complete.",
      "C": "Aminocaproic acid by mouth every 6 hours until the drains become serous.",
      "D": "Desmopressin 0.3 micrograms/kg every 2 hours until the bleeding rate slows."
    },
    "answer": "A",
    "explanation": "In significant traumatic bleeding, tranexamic acid helps when begun within 3 hours, as a 1 g dose and then 1 g over 8 hours. Delaying a day loses the benefit and may harm. Oral aminocaproic acid is unsuitable here. Frequent desmopressin does not treat fibrinolysis and causes hyponatremia.",
    "id": 146
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "A stable ICU patient, day 3 after bowel resection, has hemoglobin 7.6 g/dL, no bleeding, no cardiac disease and normal lactate. What is appropriate?",
    "options": {
      "A": "Transfuse 2 units now to reach a target hemoglobin of 10 g/dL.",
      "B": "Withhold transfusion, limit blood sampling, assess iron status and monitor the daily trend.",
      "C": "Transfuse plasma to expand volume and improve the measured hemoglobin over several hours.",
      "D": "Start an erythropoiesis-stimulating agent as treatment for the acute postoperative anemia."
    },
    "answer": "B",
    "explanation": "Above the restrictive threshold of 7 g/dL without ischemia or bleeding, watching and conserving blood is correct. A target of 10 adds risk without benefit here. Plasma cannot raise hemoglobin and causes overload. Erythropoiesis-stimulating agents act slowly and increase thrombosis.",
    "id": 147
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "After thoracotomy, chest tube output is 250 mL per hour for 3 hours. INR is 1.2, platelets 190,000 and temperature 36.8 degrees. What is indicated?",
    "options": {
      "A": "Plasma 15 mL/kg with repeat INR before the surgical team is informed.",
      "B": "Clamp the chest tube to allow pressure in the pleural space to stop bleeding.",
      "C": "Urgent surgical reexploration while resuscitating with blood as needed.",
      "D": "Platelet transfusion and observation until output exceeds 500 mL in one hour."
    },
    "answer": "C",
    "explanation": "Sustained high output with near-normal tests and temperature indicates a surgical source needing reexploration. Plasma cannot close a vessel, and it delays the surgeon. Clamping risks tension hemothorax. Platelets are adequate, and waiting for 500 mL per hour is dangerous.",
    "id": 148
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "A dialysis patient oozes after fistula revision despite normal platelet count and coagulation tests. Which drug most directly addresses uremic platelet dysfunction here?",
    "options": {
      "A": "Protamine 50 mg intravenously, given over 10 minutes with blood pressure monitoring.",
      "B": "Vitamin K 10 mg intravenously, repeated daily until the wound is fully dry.",
      "C": "Calcium gluconate 3 g intravenously, repeated every hour while the oozing persists.",
      "D": "Desmopressin 0.3 micrograms/kg intravenously, with monitoring of the serum sodium level."
    },
    "answer": "D",
    "explanation": "Desmopressin releases von Willebrand factor and improves uremic platelet function, supported by dialysis. Protamine addresses heparin, which the normal tests argue against. Vitamin K corrects factor synthesis, not platelet function. Calcium repeated without a measured deficit is inappropriate.",
    "id": 149
  },
  {
    "domain": "hematology",
    "chapter": 15,
    "question": "Fifteen minutes into a red cell unit, a ventilated patient develops hypotension, red urine and oozing from line sites. What is the first action?",
    "options": {
      "A": "Stop the unit, run saline through new tubing, recheck identity.",
      "B": "Give furosemide 40 mg and continue the unit slowly while watching the urine color.",
      "C": "Send a urine sample and wait for the result before interrupting the current unit.",
      "D": "Start broad-spectrum antibiotics and hang a second unit from the same cooler promptly."
    },
    "answer": "A",
    "explanation": "These are signs of acute hemolysis, and the unit must be stopped at once with identity checks and blood bank notification. Continuing with diuretic adds incompatible cells. Waiting for urinalysis delays stopping. A further unit from the same cooler may repeat the error.",
    "id": 150
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "A 72-year-old with atrial fibrillation and no prior stroke had warfarin stopped 5 days before colectomy. Hemostasis is good on day 1. What is best?",
    "options": {
      "A": "Start a therapeutic heparin infusion with bolus until the INR reaches 2 again.",
      "B": "Give therapeutic enoxaparin tonight, because any interruption of warfarin requires full bridging.",
      "C": "Resume warfarin when eating, use prophylactic heparin and omit therapeutic bridging.",
      "D": "Resume warfarin tonight without any heparin prophylaxis."
    },
    "answer": "C",
    "explanation": "Atrial fibrillation without recent stroke does not need bridging, which raises bleeding without lowering embolism. Warfarin resumes early and prophylaxis covers venous risk. A bolus infusion or full-dose enoxaparin adds hemorrhage. Waiting 30 days abandons stroke prevention and venous protection.",
    "id": 151
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "Day 2 after hemicolectomy, a 61-year-old with a mechanical mitral valve has stable hemoglobin and thin drain fluid. Which plan is most appropriate?",
    "options": {
      "A": "Start heparin infusion without bolus after surgical agreement, then transition to warfarin.",
      "B": "Start apixaban 5 mg twice daily, which protects mechanical valves without monitoring.",
      "C": "Continue prophylactic enoxaparin alone until discharge, then restart warfarin at home.",
      "D": "Give aspirin 81 mg daily and repeat echocardiography before considering any heparin."
    },
    "answer": "A",
    "explanation": "A mechanical mitral valve carries very high thrombotic risk, so controllable therapeutic heparin begins once hemostasis allows. Direct oral anticoagulants are contraindicated with mechanical valves. Prophylactic doses alone do not protect the valve. Aspirin with watchful imaging is grossly inadequate.",
    "id": 152
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "After a major pelvic resection with high bleeding risk, a patient who takes apixaban is stable at 20 hours. When should therapeutic apixaban resume?",
    "options": {
      "A": "Now, because a stable first night shows that the operative surfaces are secure.",
      "B": "At about 48 to 72 hours, using prophylactic heparin until then if safe.",
      "C": "At 7 days, using compression sleeves alone until then.",
      "D": "Once the INR exceeds 2, since that shows the drug effect has returned."
    },
    "answer": "B",
    "explanation": "After high bleeding risk surgery, full-dose direct anticoagulants wait about 2 to 3 days because their effect is immediate, with prophylaxis in between. Resuming at 20 hours is premature. Two weeks without cover invites clot. The INR does not measure apixaban.",
    "id": 153
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "A patient on dabigatran with acute kidney injury has life-threatening retroperitoneal bleeding after surgery. Thrombin time is greatly prolonged. What should be given?",
    "options": {
      "A": "Protamine 50 mg intravenously, followed by a repeat thrombin time within 30 minutes.",
      "B": "Vitamin K 10 mg intravenously with plasma, then observe for 12 hours.",
      "C": "Andexanet alfa infusion, repeating the dose if the thrombin time stays prolonged.",
      "D": "Idarucizumab 5 g intravenously, with resuscitation and urgent source control."
    },
    "answer": "D",
    "explanation": "Idarucizumab specifically reverses dabigatran, which accumulates in kidney injury. Protamine neutralizes heparin, not a direct thrombin inhibitor. Vitamin K and plasma do not overcome it. Andexanet targeted factor Xa inhibitors and is no longer sold in the United States.",
    "id": 154
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "A patient with a drug-eluting stent placed 6 weeks ago for infarction needs urgent bowel surgery. Clopidogrel must be held. What best limits stent risk?",
    "options": {
      "A": "Stop aspirin and clopidogrel together and replace both with prophylactic enoxaparin doses.",
      "B": "Give a therapeutic heparin infusion, which fully substitutes for platelet inhibition of stents.",
      "C": "Keep aspirin, restart clopidogrel early and involve cardiology.",
      "D": "Transfuse platelets routinely after surgery to reduce the chance of any wound bleeding."
    },
    "answer": "C",
    "explanation": "Keeping aspirin, restarting the P2Y12 inhibitor early and considering intravenous bridging with cardiology best protects a fresh stent. Stopping both invites thrombosis. Heparin does not replace platelet inhibition. Routine platelet transfusion increases thrombotic risk without a bleeding indication.",
    "id": 155
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "A patient has an epidural catheter and received enoxaparin 40 mg at 09:00. The pain service asks when it may be removed.",
    "options": {
      "A": "From 11:00, as long as the INR measured that morning is below 1.5.",
      "B": "From 21:00, with the next dose 4 hours or more later.",
      "C": "From 13:00, since 4 hours is sufficient after any prophylactic heparin preparation.",
      "D": "From 09:00 the next day, with the next dose given at the moment of removal."
    },
    "answer": "B",
    "explanation": "Twelve hours must pass after prophylactic low molecular weight heparin before removal, and the next dose waits at least 4 hours. The INR does not reflect this drug. A 4-hour interval applies to subcutaneous unfractionated heparin. Dosing at removal is unsafe.",
    "id": 156
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "Six hours after an epidural dose of local anesthetic was stopped, a patient on heparin has dense bilateral leg weakness and back pain. What next?",
    "options": {
      "A": "Arrange emergency spinal MRI and neurosurgical review, and hold further anticoagulant doses.",
      "B": "Lower the epidural rate further and reassess leg strength at the morning round.",
      "C": "Remove the catheter immediately and give the next scheduled heparin dose as usual.",
      "D": "Give intravenous dexamethasone and request physical therapy to assess mobility tomorrow."
    },
    "answer": "A",
    "explanation": "Persistent dense weakness with back pain suggests epidural hematoma, needing emergency imaging and decompression within hours. Waiting until morning loses the window. Removing a catheter during anticoagulation may worsen bleeding. Steroid and therapy do not relieve cord compression.",
    "id": 157
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "A warfarin patient with INR 3.2 has an expanding intracranial hematoma after a fall on the ward. Weight is 80 kg. Best reversal?",
    "options": {
      "A": "Vitamin K 1 mg orally, with a repeat INR the following morning before more.",
      "B": "Fresh frozen plasma 2 units, repeated if INR remains above 2 after 6 hours.",
      "C": "Idarucizumab 5 g intravenously and vitamin K 10 mg by the intravenous route.",
      "D": "Four-factor prothrombin complex concentrate with intravenous vitamin K."
    },
    "answer": "D",
    "explanation": "Life-threatening bleeding on warfarin calls for rapid factor replacement with concentrate plus intravenous vitamin K to sustain it. Low oral vitamin K is too slow. Plasma takes time and large volume. Idarucizumab reverses dabigatran only and has no action on warfarin.",
    "id": 158
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "A patient on rivaroxaban for previous thrombosis has a proximal jejunostomy feeding tube and ileus after surgery. Therapeutic anticoagulation is now safe. What is preferred?",
    "options": {
      "A": "Crushed rivaroxaban through the jejunostomy at the usual once-daily dose with water.",
      "B": "Dabigatran capsules opened and mixed with feed, given twice daily through the tube.",
      "C": "Weight-based heparin until oral absorption is reliable again.",
      "D": "Aspirin 325 mg daily through the tube until the patient can swallow tablets."
    },
    "answer": "C",
    "explanation": "Parenteral heparin gives predictable effect when absorption is uncertain. Rivaroxaban delivered beyond the stomach is poorly absorbed. Dabigatran capsules must not be opened, since exposure changes markedly. Aspirin is not adequate therapy for prior venous thrombosis.",
    "id": 159
  },
  {
    "domain": "hematology",
    "chapter": 16,
    "question": "A frail 84-year-old develops atrial fibrillation on day 2 after hip fracture repair, converting within 6 hours after potassium replacement. What is the best approach?",
    "options": {
      "A": "Start apixaban 5 mg twice daily today and continue for 6 months.",
      "B": "Correct triggers, continue prophylaxis and plan rhythm follow-up.",
      "C": "Stop all anticoagulant prophylaxis, because the rhythm has returned to normal sinus.",
      "D": "Arrange elective cardioversion next week to prevent any further episodes of fibrillation."
    },
    "answer": "B",
    "explanation": "A brief triggered episode warrants trigger correction, ongoing prophylaxis, documented stroke and bleeding assessment and follow-up monitoring. Long full-dose infusion adds bleeding without clear benefit. Stopping prophylaxis leaves venous risk. Cardioversion is pointless once sinus rhythm has returned.",
    "id": 160
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "A 70 kg woman, 8 hours after colectomy, has passed 20 mL of urine per hour for 7 hours with creatinine unchanged. How should this be classified?",
    "options": {
      "A": "No kidney injury, because serum creatinine has not risen from the baseline value.",
      "B": "Stage 1 acute kidney injury by the urine criterion.",
      "C": "Stage 3 acute kidney injury, because output below 30 mL per hour is anuria.",
      "D": "Stage 2, because output has been low for more than 6 hours."
    },
    "answer": "B",
    "explanation": "Output below 0.5 mL/kg per hour, here 35 mL, for 6 to 12 hours meets stage 1 even with normal creatinine. Creatinine lags, so a normal value does not exclude injury. Anuria and stage 3 require much lower or longer reductions. No rule doubles postoperative oliguria.",
    "id": 161
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "Two days after ruptured aneurysm repair, a ventilated man has oliguria, tense abdomen, high airway pressures and bladder pressure 26 mm Hg. What is the priority?",
    "options": {
      "A": "Urgent surgical review for likely abdominal compartment syndrome.",
      "B": "Give 1 L of crystalloid to raise renal perfusion and reassess in 4 hours.",
      "C": "Start continuous renal replacement therapy and recheck bladder pressure the following day.",
      "D": "Increase positive end-expiratory pressure to reduce the airway pressures before other action."
    },
    "answer": "A",
    "explanation": "Sustained pressure above 20 with new organ dysfunction is compartment syndrome needing urgent surgical assessment and measures to lower pressure. More fluid worsens abdominal and tissue edema. Dialysis does not relieve pressure. Higher positive end-expiratory pressure may reduce venous return further.",
    "id": 162
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "Four hours after a hysterectomy, a woman with a patent catheter has sudden complete anuria and bilateral flank pain. Vital signs are stable. What is most likely?",
    "options": {
      "A": "Antidiuresis from surgical stress, so observe for another 6 hours.",
      "B": "Early acute tubular injury from brief hypotension that occurred during the operation.",
      "C": "Volume depletion from fasting, which a single fluid bolus would correct fully.",
      "D": "Ureteral injury or obstruction, requiring urgent ultrasound and urology or gynecology review."
    },
    "answer": "D",
    "explanation": "Sudden anuria with flank pain after pelvic surgery suggests ureteral obstruction or injury, which needs imaging and surgical review. Stress antidiuresis reduces output but rarely stops it with pain. Tubular injury and fasting depletion do not usually cause abrupt total anuria.",
    "id": 163
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "An obese patient after 7 hours in lithotomy has brown urine, thigh pain and creatine kinase 28,000 units/L. Potassium is 5.4. What is the best treatment?",
    "options": {
      "A": "Restrict fluid to 500 mL daily to protect the kidneys from overload.",
      "B": "Start low-dose dopamine to increase renal blood flow and flush out the pigment.",
      "C": "Give isotonic fluid early and check potassium and compartments.",
      "D": "Give hydroxyethyl starch to expand volume quickly with a smaller infused amount."
    },
    "answer": "C",
    "explanation": "Rhabdomyolysis needs early isotonic fluid, close potassium monitoring and watching for compartment syndrome. Severe restriction concentrates pigment in tubules. Low-dose dopamine does not protect kidneys and causes arrhythmia. Hydroxyethyl starch increases kidney injury.",
    "id": 164
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "A patient 8 L positive after sepsis surgery is oliguric with adequate pressure. A furosemide 1 mg/kg dose yields 90 mL over 2 hours. What does this suggest?",
    "options": {
      "A": "Likely progression, so reassess closely for renal replacement.",
      "B": "Intravascular depletion, so several further liters of crystalloid should now be given.",
      "C": "Imminent recovery, so continue maintenance fluid and recheck creatinine in 3 days.",
      "D": "Diuretic resistance only, so repeat the same dose and reassess tomorrow."
    },
    "answer": "A",
    "explanation": "Less than 200 mL in 2 hours after a stress dose predicts progression, prompting preparation for dialysis in an overloaded patient. A poor response does not show depletion when he is markedly positive. It does not signal recovery. Catheter patency must still be checked.",
    "id": 165
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "A stable patient with creatinine 3.2 mg/dL on day 3 has potassium 4.8, pH 7.33, no overload and rising urine output. What is best?",
    "options": {
      "A": "Start continuous renal replacement therapy now because creatinine has exceeded 3 mg/dL.",
      "B": "Start intermittent hemodialysis today to shorten the duration of kidney injury.",
      "C": "Place a subclavian dialysis catheter now so therapy can begin rapidly later.",
      "D": "Continue supportive care, reassess closely and defer dialysis."
    },
    "answer": "D",
    "explanation": "Without an urgent indication and with recovery signs, deferral is safe, and trials did not favor accelerated starts. A creatinine number alone is not an indication. Dialysis does not hasten recovery. A subclavian line risks central stenosis.",
    "id": 166
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "A patient with liver failure on citrate CRRT has falling ionized calcium, rising total calcium and worsening acidosis. The calcium ratio is 2.9. What is happening?",
    "options": {
      "A": "Filter failure from clotting, which requires more citrate to prolong the circuit.",
      "B": "Citrate accumulation, so reduce or stop citrate and change the anticoagulation plan.",
      "C": "Primary hyperparathyroidism, so reduce the calcium infusion and add a calcimimetic drug.",
      "D": "Heparin-induced thrombocytopenia, so begin argatroban and continue citrate at the same rate."
    },
    "answer": "B",
    "explanation": "A total to ionized calcium ratio above 2.5 with acidosis indicates citrate is not being metabolized. More citrate would worsen it. Parathyroid disease does not fit this pattern or setting. Thrombocytopenia testing is unrelated to these calcium changes.",
    "id": 167
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "An 80 kg patient needs CRRT after aortic surgery. Which delivered effluent dose is appropriate for him?",
    "options": {
      "A": "About 500 mL per hour, to minimize losses of drugs and electrolytes.",
      "B": "About 4,800 mL per hour, since higher intensity has been shown to save lives.",
      "C": "About 1,600 to 2,000 mL per hour, prescribing slightly more.",
      "D": "About 250 mL per hour, increased if creatinine rises after two days."
    },
    "answer": "C",
    "explanation": "Delivered dose of 20 to 25 mL/kg per hour equals 1,600 to 2,000 mL per hour here, with a higher prescription for downtime. Very low rates underdialyze. Doubling to about 60 mL/kg has not improved survival and increases losses.",
    "id": 168
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "A patient with shock and hyperkalemia needs dialysis access. He has stage 4 chronic kidney disease. Which site is preferred?",
    "options": {
      "A": "Right internal jugular vein under ultrasound guidance, sparing the subclavian veins.",
      "B": "Right subclavian vein, because it is the most comfortable site for long use.",
      "C": "Left subclavian vein, keeping the neck free for a later central venous catheter.",
      "D": "A large forearm vein, since it can later be converted into a fistula."
    },
    "answer": "A",
    "explanation": "The right internal jugular gives a direct path and avoids stenosis that would compromise future fistulas. Subclavian catheters cause central stenosis. A forearm vein cannot take a dialysis catheter and should be preserved for a fistula.",
    "id": 169
  },
  {
    "domain": "renal_metabolic",
    "chapter": 17,
    "question": "On CRRT removing 150 mL per hour, a patient's norepinephrine need doubles and lactate rises with cool knees. What should be done first?",
    "options": {
      "A": "Raise removal to 200 mL per hour to reduce tissue edema and improve oxygen delivery.",
      "B": "Reduce or stop net fluid removal and look for bleeding, sepsis and other causes.",
      "C": "Add a second vasopressor so that the planned fluid balance can be achieved.",
      "D": "Increase the effluent rate to clear the lactate faster from the circulation."
    },
    "answer": "B",
    "explanation": "Hypoperfusion during removal calls for slowing or stopping removal and searching for other causes. Faster removal deepens the deficit. Adding drugs to preserve a balance target puts the number ahead of the patient. More effluent does not treat the cause.",
    "id": 170
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "A 58-year-old man after colectomy has a seizure. Sodium is 116 mEq/L, down from 138 yesterday, after hypotonic fluids. What is the first treatment?",
    "options": {
      "A": "Restrict free water to 800 mL daily and repeat sodium in the morning.",
      "B": "Give 0.9 percent saline at 75 mL per hour with a repeat level tonight.",
      "C": "Give 3 percent saline 100 to 150 mL boluses with sodium checks after each.",
      "D": "Give furosemide 40 mg alone and observe for further seizure activity."
    },
    "answer": "C",
    "explanation": "Seizure with acute hyponatremia needs hypertonic saline boluses to raise sodium by a few points quickly. Water restriction and isotonic saline act far too slowly and saline may worsen retention. A diuretic alone does not reliably raise sodium or protect the brain.",
    "id": 171
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "A malnourished woman with alcohol use and sodium 104 has improved after hypertonic saline, now passing 500 mL of dilute urine hourly. What is the concern?",
    "options": {
      "A": "Overcorrection risk, so check sodium often and consider desmopressin.",
      "B": "Recovery of kidney function, so sodium checks can safely be reduced to daily.",
      "C": "Cerebral salt wasting, so hypertonic saline should be increased to match urine output.",
      "D": "Osmotic diuresis, so replace urine output with 0.9 percent saline."
    },
    "answer": "A",
    "explanation": "A brisk water diuresis signals rapid rise in a patient at high risk of osmotic demyelination, needing close monitoring and often desmopressin. Daily checks would miss overshoot. More hypertonic saline worsens it. Nothing suggests glucose diuresis, and sodium testing remains essential.",
    "id": 172
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "After kidney injury, potassium is 7.1 mEq/L with a widened QRS. A central line is present. Which drug should be given first?",
    "options": {
      "A": "Sodium zirconium cyclosilicate 10 g through the nasogastric tube, repeated 3 times.",
      "B": "Regular insulin 10 units with dextrose 25 g as a rapid intravenous bolus.",
      "C": "Furosemide 80 mg intravenously, with a repeat potassium level after 2 hours.",
      "D": "Calcium chloride 1 g intravenously to stabilize the cardiac membrane at once."
    },
    "answer": "D",
    "explanation": "Calcium protects the heart within minutes and comes first when conduction is affected. Insulin with dextrose follows to shift potassium but acts more slowly. A binder takes hours. A diuretic depends on kidney response and does nothing immediate for the rhythm.",
    "id": 173
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "Potassium stays at 3.0 mEq/L despite 80 mEq of replacement in a patient with high stoma output and ventricular ectopy. What is next?",
    "options": {
      "A": "Infuse potassium at 60 mEq per hour through a peripheral cannula without monitoring.",
      "B": "Replace magnesium first, then continue monitored potassium replacement.",
      "C": "Start an amiodarone infusion and stop all potassium until the ectopy settles.",
      "D": "Give sodium bicarbonate to raise pH and move potassium into the blood."
    },
    "answer": "B",
    "explanation": "Refractory hypokalemia commonly reflects magnesium deficiency, which causes renal potassium wasting. A very rapid peripheral infusion is dangerous. Antiarrhythmic therapy without correcting the deficit misses the cause. Alkalinization drives potassium into cells and lowers the serum level further.",
    "id": 174
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "A gas shows pH 7.24, bicarbonate 12 mEq/L and PaCO2 42 mm Hg in a drowsy patient after laparotomy. What is the interpretation?",
    "options": {
      "A": "Pure metabolic acidosis with appropriate respiratory compensation that needs no other action.",
      "B": "Primary respiratory acidosis with complete renal compensation from long-standing lung disease.",
      "C": "Metabolic acidosis with an added respiratory acidosis needing support.",
      "D": "Metabolic alkalosis with respiratory compensation that will resolve after saline infusion."
    },
    "answer": "C",
    "explanation": "The Winter formula predicts a PaCO2 of 24 to 28, so 42 shows an added respiratory acidosis in a drowsy patient. It is not appropriately compensated. Low bicarbonate excludes compensated chronic respiratory acidosis. A low pH and bicarbonate cannot be alkalosis.",
    "id": 175
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "A patient on empagliflozin, day 1 after bowel surgery, has glucose 160 mg/dL, anion gap 24 and vomiting. What should be done?",
    "options": {
      "A": "Reassure, since a glucose below 200 mg/dL excludes diabetic ketoacidosis in this setting.",
      "B": "Measure ketones and give insulin with dextrose, fluids and potassium as needed.",
      "C": "Give sodium bicarbonate infusion alone and restart empagliflozin once the pH improves.",
      "D": "Start metformin to lower glucose and repeat the chemistry panel the next day."
    },
    "answer": "B",
    "explanation": "SGLT2 inhibitors cause ketoacidosis at near-normal glucose, treated with insulin, dextrose, fluid and electrolytes until the gap closes. Glucose does not exclude it. Bicarbonate alone ignores ketogenesis and the drug should stay held. Metformin adds lactate risk.",
    "id": 176
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "After transsphenoidal pituitary surgery, urine is 450 mL per hour for 3 hours, urine osmolality 90 and sodium 149. What is indicated?",
    "options": {
      "A": "Desmopressin, then hourly output and frequent sodium checks.",
      "B": "Fluid restriction to 1 L daily until the urine volume returns to normal.",
      "C": "Furosemide to remove excess intraoperative fluid and lower the sodium concentration.",
      "D": "A standing order of desmopressin every 6 hours for the next 5 days."
    },
    "answer": "A",
    "explanation": "Dilute polyuria with rising sodium after pituitary surgery indicates diabetes insipidus, treated with titrated desmopressin. Restricting fluid worsens hypernatremia. A loop diuretic increases water loss. Fixed repeated doses risk hyponatremia when the pattern later changes to water retention.",
    "id": 177
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "Day 1 after total thyroidectomy, a woman has perioral tingling, carpal spasm and a long QT. The neck is soft and flat. What is best?",
    "options": {
      "A": "Give oral calcium carbonate at bedtime and recheck the level in 48 hours.",
      "B": "Give magnesium sulfate alone and avoid calcium because of the prolonged QT interval.",
      "C": "Sedate with lorazepam for anxiety and observe the spasm over the next hour.",
      "D": "Give intravenous calcium gluconate and correct any low magnesium."
    },
    "answer": "D",
    "explanation": "Symptomatic hypocalcemia with a long QT needs intravenous calcium with magnesium correction and monitoring. Oral calcium with late testing is too slow. Magnesium alone will not restore calcium, and calcium shortens the interval. Sedation hides a dangerous disorder.",
    "id": 178
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "A ventilated patient has pH 7.54, bicarbonate 39, urine chloride 8 mEq/L after nasogastric suction, and is mildly hypovolemic. What should be given?",
    "options": {
      "A": "Acetazolamide 500 mg daily without fluid or potassium until bicarbonate reaches 24.",
      "B": "Sodium chloride with potassium chloride replacement, plus acid suppression to limit losses.",
      "C": "Lactated Ringer solution with added sodium acetate in the parenteral nutrition bag.",
      "D": "A higher ventilator rate to lower carbon dioxide and improve the pH quickly."
    },
    "answer": "B",
    "explanation": "Low urine chloride with volume depletion indicates chloride-responsive alkalosis, corrected with saline and potassium chloride and reduced gastric acid loss. Acetazolamide alone worsens depletion. Acetate adds alkali. Raising ventilation increases the pH further.",
    "id": 179
  },
  {
    "domain": "renal_metabolic",
    "chapter": 18,
    "question": "A malnourished 79-year-old starting enteral feed after hip surgery has phosphate 1.1 mg/dL and new weakness on day 2. What is the best management?",
    "options": {
      "A": "Increase the feed rate to goal quickly so that nutritional deficits are corrected.",
      "B": "Stop all nutrition for a week and give oral phosphate once daily.",
      "C": "Give phosphate and thiamine, and hold calorie advancement.",
      "D": "Start an insulin infusion to lower glucose and recheck phosphate in 48 hours."
    },
    "answer": "C",
    "explanation": "This is refeeding syndrome: replace phosphate intravenously, give thiamine, keep calories low and monitor. Advancing feed worsens shifts. A week without nutrition and minimal oral phosphate is inadequate. Insulin drives more phosphate into cells and delays detection.",
    "id": 180
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "Nine hours after colectomy, a ventilated 70-year-old has two arterial glucose values of 232 and 246 mg/dL while receiving 5 percent dextrose. What is the best next step?",
    "options": {
      "A": "Stop all dextrose and recheck the glucose again after 6 hours of observation",
      "B": "Order correction-scale subcutaneous insulin every 6 hours without basal coverage",
      "C": "Start an intravenous insulin infusion targeting 140 to 180 mg/dL with hourly checks",
      "D": "Start an intravenous insulin infusion targeting 80 to 110 mg/dL with hourly checks"
    },
    "answer": "C",
    "explanation": "Persistent glucose above 180 mg/dL in a critically ill adult calls for an infusion aiming at 140 to 180 mg/dL. Removing dextrose and waiting leaves the hyperglycemia untreated. A correction scale alone is inadequate for persistent values and absorbs poorly with edema. The 80 to 110 mg/dL target increases hypoglycemia and mortality.",
    "id": 181
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A sedated man on an insulin infusion at 6 units per hour has tube feeds stopped for a CT scan. An hour later his glucose is 48 mg/dL. What is the priority?",
    "options": {
      "A": "Give 25 g of intravenous dextrose, stop the infusion and recheck in 15 minutes",
      "B": "Give 1 mg of intramuscular glucagon, halve the infusion rate and recheck in 1 hour",
      "C": "Resume tube feeds at the previous rate and continue the infusion while monitoring hourly",
      "D": "Halve the infusion rate, start 5 percent dextrose at 50 mL per hour and recheck in 1 hour"
    },
    "answer": "A",
    "explanation": "Level 2 hypoglycemia needs immediate intravenous dextrose, the insulin off and an early recheck. Glucagon is slower and depends on liver stores when intravenous access exists. Restarting feeds is too slow and leaves a high insulin rate running. A low-rate dextrose drip with continued insulin corrects far too gradually to protect the brain.",
    "id": 182
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "Forty-eight hours after gastric bypass, a woman who took dapagliflozin preoperatively has glucose 148 mg/dL, bicarbonate 13 mmol/L and anion gap 22. Best next step?",
    "options": {
      "A": "Give a 1 liter saline bolus and repeat the chemistry panel in 6 hours",
      "B": "Infuse sodium bicarbonate and hold insulin because the glucose value is nearly normal",
      "C": "Order a correction scale and advance the clear liquid diet as tolerated overnight",
      "D": "Measure ketones, then run insulin together with dextrose while replacing potassium"
    },
    "answer": "D",
    "explanation": "This pattern is euglycemic ketoacidosis from an SGLT2 inhibitor, which resolves with insulin plus dextrose and potassium guided by levels. Saline alone does not stop ketone production. Bicarbonate is generally reserved for pH below 7.0 and does not treat ketosis. A correction scale with diet advancement would deliver almost no insulin at this glucose.",
    "id": 183
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A man on prednisone 15 mg daily for 2 years is hypotensive 5 hours after bowel resection despite fluids; hemoglobin is stable. What should you do now?",
    "options": {
      "A": "Schedule a cosyntropin stimulation test for the morning before giving any corticosteroid",
      "B": "Give hydrocortisone 100 mg intravenously now, then 200 mg over each 24 hours",
      "C": "Restart his home prednisone 15 mg through the nasogastric tube this evening",
      "D": "Give dexamethasone 1 mg intravenously and reassess the blood pressure in 4 hours"
    },
    "answer": "B",
    "explanation": "Probable adrenal crisis is treated immediately with stress-dose hydrocortisone while bleeding and sepsis are also assessed. Waiting for stimulation testing delays life-saving therapy. The home dose is far below stress needs and enteral absorption is unreliable after bowel surgery. A small dexamethasone dose gives no mineralocorticoid effect and too little cover.",
    "id": 184
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "Two hours after adrenalectomy for pheochromocytoma, mean arterial pressure is 55 mmHg and glucose 58 mg/dL; drain output is minimal. Best management?",
    "options": {
      "A": "Give phentolamine and a beta blocker to counter residual catecholamine release from tissue",
      "B": "Start an insulin infusion and restrict fluids until the blood pressure recovers on its own",
      "C": "Give dextrose, expand volume and start norepinephrine, rechecking glucose at least hourly",
      "D": "Give dextrose and begin high-dose esmolol to limit the reflex tachycardia after resection"
    },
    "answer": "C",
    "explanation": "Removing the tumor withdraws catecholamines, leaving vasodilation, volume depletion and rebound insulin release, so dextrose, fluid and norepinephrine fit. Phentolamine would deepen the hypotension. Insulin worsens hypoglycemia and fluid restriction worsens shock. Esmolol blunts the compensatory heart rate in a vasodilated patient.",
    "id": 185
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "After urgent hernia repair, a woman with Graves disease has temperature 40 C, heart rate 160 and agitation, without rigidity. Which treatment order is correct?",
    "options": {
      "A": "Iodine solution first, then propylthiouracil after 6 hours, then a beta blocker if needed",
      "B": "Aspirin for fever, then methimazole, then iodine given at the same time as methimazole",
      "C": "Radioactive iodine first, then beta blockade, then hydrocortisone once the fever has settled",
      "D": "Beta blockade, then a thionamide, iodine at least 1 hour later, plus hydrocortisone and cooling"
    },
    "answer": "D",
    "explanation": "Thyroid storm is treated by blocking adrenergic effects, then synthesis, then release after the thionamide has acted, with steroids and cooling. Iodine given first supplies substrate for more hormone. Aspirin raises free hormone levels and iodine should not be simultaneous. Radioactive iodine has no role in acute storm.",
    "id": 186
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "An 82-year-old woman is not waking 2 days after hip surgery: temperature 34.2 C, heart rate 44, sodium 126 mmol/L. Her levothyroxine was omitted. Best treatment?",
    "options": {
      "A": "Hydrocortisone first, then intravenous levothyroxine, with ventilatory support and passive rewarming",
      "B": "Intravenous levothyroxine first, then hydrocortisone tomorrow if the blood pressure falls further",
      "C": "Restart oral levothyroxine through the feeding tube at the home dose and apply rapid active external rewarming",
      "D": "Give flumazenil and naloxone and recheck thyroid function tests after 72 hours"
    },
    "answer": "A",
    "explanation": "Suspected myxedema coma needs steroid cover before thyroid hormone, intravenous levothyroxine, airway support and gentle warming. Giving hormone first can provoke adrenal crisis. Enteral absorption is unreliable and rapid external warming can cause vasodilatory collapse. Reversal agents do not treat hypothyroidism and waiting is dangerous.",
    "id": 187
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A man with type 1 diabetes is on an insulin infusion at 1.5 units per hour and is now eating. How should the drip be stopped?",
    "options": {
      "A": "Stop the infusion at breakfast and give rapid-acting insulin according to a correction scale",
      "B": "Give basal insulin about 2 hours before stopping, with prandial and correction doses",
      "C": "Stop the infusion, then give basal insulin once the next glucose exceeds 180 mg/dL",
      "D": "Give basal insulin at bedtime and stop the infusion this morning when breakfast arrives"
    },
    "answer": "B",
    "explanation": "Intravenous insulin lasts minutes, so subcutaneous basal insulin must overlap by about 2 hours in a patient who has no insulin of his own. A correction scale alone omits basal insulin. Waiting for hyperglycemia invites ketoacidosis. A bedtime injection leaves a gap of many hours.",
    "id": 188
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A septic patient recovering from laparotomy has TSH 0.3 mIU/L, low T3 and low-normal free thyroxine, with no thyroid history. What is the best action?",
    "options": {
      "A": "Start intravenous liothyronine to speed weaning from vasopressors and the ventilator",
      "B": "Start low-dose levothyroxine and recheck free thyroxine after 48 hours of therapy",
      "C": "Treat the illness and repeat thyroid tests after recovery unless features develop",
      "D": "Start methimazole because the suppressed thyrotropin indicates early hyperthyroidism"
    },
    "answer": "C",
    "explanation": "This is the pattern of nonthyroidal illness, which needs no hormone therapy. Liothyronine has not shown benefit here and risks arrhythmia. Levothyroxine treats a deficiency that has not been shown. A mildly low thyrotropin with low hormone levels does not indicate hyperthyroidism, so methimazole would harm.",
    "id": 189
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A patient with diabetic ketoacidosis after pancreatic drainage has glucose 420 mg/dL, pH 7.18 and potassium 3.0 mmol/L. What comes first?",
    "options": {
      "A": "Start regular insulin at 0.1 units per kg per hour now and add potassium after 2 hours",
      "B": "Give sodium bicarbonate to raise the pH before starting any insulin or potassium",
      "C": "Give an insulin bolus of 0.15 units per kg and then recheck potassium",
      "D": "Give isotonic fluid and replace potassium, holding insulin until potassium reaches 3.5"
    },
    "answer": "D",
    "explanation": "With potassium below 3.5 mmol/L, insulin would drive it lower and risk arrhythmia, so fluid and potassium come first. Starting insulin with delayed potassium does exactly that harm. Bicarbonate is not indicated at this pH and lowers potassium further. An insulin bolus produces an abrupt potassium shift.",
    "id": 190
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A well-nourished 50-year-old has ileus 3 days after elective colectomy and cannot tolerate enteral feeding. He is stable. What is the best plan?",
    "options": {
      "A": "Start full-dose parenteral nutrition today through a new peripherally inserted central catheter",
      "B": "Continue supportive care, attempt enteral intake and start parenteral nutrition near day 7",
      "C": "Start peripheral parenteral nutrition at full calorie goal until bowel function returns",
      "D": "Place a postpyloric tube today and advance to goal rate with scheduled prokinetics."
    },
    "answer": "B",
    "explanation": "A well-nourished adult can wait about a week before parenteral nutrition, with enteral attempts as the gut recovers. Immediate full parenteral feeding adds catheter and metabolic risk without benefit. Peripheral formulas cannot safely meet full goals. Pushing gastric feeds despite distension invites vomiting and aspiration.",
    "id": 191
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A man with BMI 15 and 3 weeks of minimal intake needs tube feeds after bowel surgery. Phosphate is 2.4 mg/dL. Best next step?",
    "options": {
      "A": "Start feeds at full goal and replace phosphate if it falls below 1.0 mg/dL",
      "B": "Hold all nutrition for 5 days until phosphate, potassium and magnesium normalize",
      "C": "Start feeds at 25 kcal per kg and give thiamine after the first 24 hours",
      "D": "Give thiamine first, replace electrolytes and start feeding near 10 kcal per kg daily"
    },
    "answer": "D",
    "explanation": "He is at high refeeding risk, so thiamine precedes carbohydrate, electrolytes are replaced and calories start low with frequent checks. Full-goal feeding with late replacement risks cardiac and respiratory failure. Prolonged withholding deepens starvation. Starting at 25 kcal per kg with delayed thiamine can precipitate Wernicke encephalopathy.",
    "id": 192
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A patient on norepinephrine rising from 0.1 to 0.4 mcg/kg/min receives tube feeds; new distension and lactate 4.2 mmol/L appear. What now?",
    "options": {
      "A": "Reduce the feed rate by half and add intravenous erythromycin every 8 hours",
      "B": "Continue feeds and check gastric residual volume again in 4 hours",
      "C": "Stop enteral feeding, evaluate for bowel ischemia and notify the surgeon",
      "D": "Switch to a fiber-rich formula and give a rectal stimulant for distension"
    },
    "answer": "C",
    "explanation": "Escalating vasopressors with distension and rising lactate suggest mesenteric ischemia, so feeding stops and urgent evaluation follows. A slower rate with a prokinetic still loads an underperfused bowel. Waiting for a residual volume delays diagnosis. Fiber and stimulants can worsen ischemic or obstructed gut.",
    "id": 193
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A sedated 80 kg patient receives propofol at 40 mL per hour plus tube feeds at 25 kcal per kg. Glucose and triglycerides are rising. Best action?",
    "options": {
      "A": "Count propofol lipid calories and reduce feed energy while preserving protein delivery",
      "B": "Stop the tube feeds for now and rely on propofol calories until sedation is weaned",
      "C": "Increase the insulin infusion rate and leave both energy sources unchanged for 48 hours",
      "D": "Change to a high-fat formula to lower the carbohydrate content of nutrition"
    },
    "answer": "A",
    "explanation": "Propofol at 40 mL per hour supplies about 1,000 kcal daily, so total intake is far above need and feed energy should fall while protein continues. Stopping feeds removes protein and gut stimulation. More insulin alone leaves overfeeding and hypertriglyceridemia in place. A high-fat formula adds to the triglyceride load.",
    "id": 194
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "Which gastric residual finding in a comfortable patient with a soft abdomen most reasonably justifies holding gastric feeds and adding a prokinetic?",
    "options": {
      "A": "A single residual of 150 mL measured 4 hours after starting feeds",
      "B": "A residual above 500 mL over 6 hours despite appropriate head elevation",
      "C": "A residual of 200 mL on two consecutive checks in a patient who is passing stool",
      "D": "A residual of 50 mL with bowel sounds that are difficult to hear"
    },
    "answer": "B",
    "explanation": "A volume above 500 mL over 6 hours is the usual threshold for holding and treating intolerance. Single or moderate volumes of 150 to 200 mL in a comfortable patient do not warrant stopping and only reduce delivery. Quiet bowel sounds with a small residual do not show intolerance.",
    "id": 195
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A woman vomiting for 6 weeks after sleeve gastrectomy is confused with nystagmus and unsteady gait. Glucose is 76 mg/dL. What is first?",
    "options": {
      "A": "Start a 10 percent dextrose infusion now and add a standard multivitamin to the following bag",
      "B": "Order head CT and vitamin levels and await the results before supplementation",
      "C": "Start parenteral nutrition at goal calories through a central catheter tonight",
      "D": "Give high-dose intravenous thiamine now, before any glucose or nutrition is started"
    },
    "answer": "D",
    "explanation": "This is likely Wernicke encephalopathy, treated immediately with high-dose thiamine ahead of carbohydrate. Dextrose first can worsen neurologic injury. Waiting for levels or imaging loses time when treatment is safe. Full parenteral feeding adds a large glucose load and refeeding risk.",
    "id": 196
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "After esophagectomy, chest drain output turns milky at 900 mL daily once jejunal feeds begin. Fluid triglycerides are 420 mg/dL. Best next step?",
    "options": {
      "A": "Increase the standard polymeric formula rate to replace the protein and fat being lost in the drain",
      "B": "Remove the chest drain to reduce ongoing suction on the thoracic duct",
      "C": "Change to fat-free or parenteral nutrition and discuss the leak with the surgeon",
      "D": "Start broad antibiotics for empyema and continue the current feeding formula"
    },
    "answer": "C",
    "explanation": "High triglycerides with milky fluid indicate chyle leak, managed by limiting long-chain fat or using parenteral nutrition and involving the surgeon given the volume. More standard formula increases chyle flow. Removing the drain allows accumulation and lung compression. Antibiotics do not address a lymphatic leak.",
    "id": 197
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A 65 kg patient with BMI 22 and acute kidney injury on day 4 receives 0.6 g/kg/day protein to delay dialysis. Best change?",
    "options": {
      "A": "Raise protein progressively toward 1.2 to 2.0 g/kg and manage renal support as indicated",
      "B": "Keep protein at 0.6 g/kg until serum creatinine and urine output have both returned to baseline",
      "C": "Raise protein to 3.0 g/kg immediately to replace muscle lost since surgery",
      "D": "Stop protein and supply energy as dextrose until urine output recovers fully"
    },
    "answer": "A",
    "explanation": "Protein should not be restricted to postpone dialysis; a progressive moderate to high target suits critical illness. Continued restriction accelerates muscle loss. An abrupt very high dose has shown no benefit and possible harm in kidney injury. Dextrose alone provides no amino acids.",
    "id": 198
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A patient with an ileostomy puts out 2.4 liters daily, drinks large volumes of water and has sodium 128 mmol/L. Best advice?",
    "options": {
      "A": "Encourage more plain water, tea and dilute juice to match the volume lost from the stoma",
      "B": "Limit hypotonic drinks, use oral glucose-saline, add loperamide and replace losses",
      "C": "Stop all oral intake and give maintenance 5 percent dextrose intravenously",
      "D": "Add a sorbitol-containing liquid supplement and restrict sodium intake daily"
    },
    "answer": "B",
    "explanation": "Hypotonic fluid pulls sodium into the bowel, so restriction plus glucose-saline solution and antimotility drugs reduces output and restores sodium. More water worsens the losses. Dextrose maintenance provides no sodium and deepens hyponatremia. Sorbitol increases output and sodium restriction is the opposite of need.",
    "id": 199
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A nasogastric tube has been placed for feeding in a ventilated patient after laparotomy. What confirms it is safe to use?",
    "options": {
      "A": "Hearing a rush of injected air over the epigastrium with a stethoscope",
      "B": "Aspirating a small volume of clear fluid from the tube with a syringe",
      "C": "A radiograph showing the tube following the esophagus with its tip in the stomach",
      "D": "Stable oxygen saturation and no cough during the first 50 mL of water"
    },
    "answer": "C",
    "explanation": "Radiographic confirmation of the whole course and tip is the standard before first use. Air auscultation can sound convincing with a tube in the bronchus or pleura. Clear fluid can come from the lung or pleural space. Sedated ventilated patients may not cough or desaturate with a misplaced tube.",
    "id": 200
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "A ventilated man, 6 hours after laparotomy, grimaces and resists turning; CPOT is 5 and blood pressure 162/90. Best first action?",
    "options": {
      "A": "Start a midazolam infusion to settle the agitation and allow comfortable repositioning later tonight",
      "B": "Give analgesia, check for a cause, and repeat the CPOT after the drug acts",
      "C": "Give intravenous labetalol to lower the blood pressure and reassess in an hour",
      "D": "Record the patient as comfortable unless heart rate also rises above baseline"
    },
    "answer": "B",
    "explanation": "A CPOT of 3 or more indicates significant pain, which is treated and reassessed while looking for a cause. Midazolam sedates without analgesia and worsens delirium. Antihypertensive therapy treats the sign rather than the pain. Waiting for tachycardia relies on vital signs, which are unreliable pain measures.",
    "id": 201
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "Twelve hours after open aortic surgery, a patient with a thoracic epidural develops new bilateral leg weakness. What is the priority?",
    "options": {
      "A": "Lower the infusion rate and recheck motor function at the next routine assessment",
      "B": "Remove the epidural catheter at once and begin an intravenous lidocaine infusion to replace it",
      "C": "Give a fluid bolus and reassess strength after blood pressure has improved",
      "D": "Stop the infusion, call anesthesia and arrange emergency MRI with neurosurgical review"
    },
    "answer": "D",
    "explanation": "New weakness may be an epidural hematoma or cord ischemia, where hours determine recovery, so the infusion stops and urgent imaging follows. A routine recheck wastes time. Pulling the catheter adds risk if anticoagulated and lidocaine does not address the problem. Fluid alone ignores possible compression.",
    "id": 202
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "A patient receiving unfractionated heparin 5,000 units every 8 hours needs epidural catheter removal. When is this appropriate?",
    "options": {
      "A": "Immediately before the next scheduled dose, regardless of when the last was given",
      "B": "24 hours after the last dose, holding all further heparin for 2 days",
      "C": "2 hours after the last dose, provided the international normalized ratio is below 2.0",
      "D": "4 to 6 hours after the last dose, after checking platelets if heparin exceeds 4 days"
    },
    "answer": "D",
    "explanation": "Removal 4 to 6 hours after a subcutaneous dose with platelets checked after several days fits current guidance. Timing only to the next dose ignores when the last one was actually given. A full day with heparin withheld adds clot risk without need. Removing at 2 hours hits near peak effect and INR does not measure heparin.",
    "id": 203
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "A 90 kg man with a wound catheter and lidocaine infusion becomes confused, then has a seizure and wide QRS. Best next step?",
    "options": {
      "A": "Stop all local anesthetics, secure the airway, give lipid emulsion and treat the seizure",
      "B": "Give a large propofol bolus to stop the seizure and continue the lidocaine infusion for analgesia",
      "C": "Give a calcium channel blocker for the wide complex rhythm and check magnesium",
      "D": "Administer flumazenil and naloxone and obtain a head CT before further treatment"
    },
    "answer": "A",
    "explanation": "This is local anesthetic systemic toxicity, treated by stopping the drugs, supporting oxygenation, controlling seizures and giving lipid. Large propofol doses depress the heart and lidocaine must stop. Calcium channel blockers are avoided in this setting. Reversal agents do not apply and imaging delays treatment.",
    "id": 204
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "A 72-year-old with eGFR 20 needs opioid analgesia after hip fracture repair. Which choice is most appropriate?",
    "options": {
      "A": "Morphine infusion at a standard rate with nightly checks of respiratory rate",
      "B": "Meperidine boluses every 4 hours to avoid the histamine release of morphine",
      "C": "Scheduled extended-release oxycodone at the usual adult dose with as-needed boluses.",
      "D": "Small titrated hydromorphone or fentanyl doses with sedation monitoring and a block"
    },
    "answer": "D",
    "explanation": "Fentanyl or cautious hydromorphone with a regional block limits accumulation and total opioid load. Morphine metabolites collect in kidney failure and cause sedation and seizures. Meperidine has a neurotoxic metabolite. High-dose extended-release tablets cannot be titrated and accumulate dangerously.",
    "id": 205
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "A patient on PCA is drowsy, breathing 7 per minute with saturation 95 percent on 4 liters of oxygen. Best action?",
    "options": {
      "A": "Reassure staff since saturation is normal and reassess after 30 minutes",
      "B": "Stimulate, stop the PCA, support breathing and give titrated naloxone 0.04 to 0.1 mg",
      "C": "Give naloxone 2 mg as a single intravenous push and restart the PCA once fully awake",
      "D": "Increase the oxygen flow and lengthen the PCA lockout interval to 15 minutes"
    },
    "answer": "B",
    "explanation": "Oxygen masks hypoventilation, so the response is to stimulate, stop opioid delivery, support ventilation and titrate small naloxone doses. Watching risks apnea. A large push causes pain, withdrawal and pulmonary edema. More oxygen and a longer lockout leave the depression untreated.",
    "id": 206
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "On day 1 after tibial fixation with a popliteal block, pain is rising and passive toe extension is agonizing. What should happen?",
    "options": {
      "A": "Request an additional block and increase the opioid dose before further assessment",
      "B": "Elevate the leg well above heart level and apply ice until the pain settles",
      "C": "Call the surgeon urgently and assess compartments, with pressure measurement as indicated",
      "D": "Wait for the block to wear off and repeat the neurovascular examination tomorrow"
    },
    "answer": "C",
    "explanation": "Pain on passive stretch and breakthrough pain suggest compartment syndrome, which needs immediate surgical review and possible fasciotomy. More analgesia can hide it. High elevation and ice can further lower perfusion. Waiting until tomorrow risks irreversible muscle and nerve injury.",
    "id": 207
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "A patient on buprenorphine 16 mg daily has emergency abdominal surgery. Which analgesic plan is best?",
    "options": {
      "A": "Continue buprenorphine in divided doses, add multimodal therapy and titrate full agonists as needed",
      "B": "Stop buprenorphine at admission and use standard opioid-naive PCA settings with no background infusion after surgery",
      "C": "Withhold all opioids because maintenance therapy makes additional doses ineffective",
      "D": "Switch buprenorphine to oral naltrexone to prevent relapse during the hospital stay"
    },
    "answer": "A",
    "explanation": "Continuing buprenorphine prevents withdrawal and relapse, with added agonists and non-opioids for surgical pain. Stopping it and using naive settings undertreats pain. Full agonists can still provide analgesia alongside it. Naltrexone blocks opioid analgesia and precipitates withdrawal.",
    "id": 208
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "After coronary artery bypass surgery with creatinine rising from 1.0 to 1.8 mg/dL, which analgesic order should be removed?",
    "options": {
      "A": "Acetaminophen 1 g every 6 hours in a patient with normal liver tests",
      "B": "Low-dose fentanyl boluses given before physiotherapy and chest drain removal",
      "C": "Intravenous ketorolac 30 mg every 6 hours scheduled for the next 4 days",
      "D": "A chest wall fascial plane catheter with dilute local anesthetic infusion"
    },
    "answer": "C",
    "explanation": "NSAIDs are contraindicated after bypass surgery and worsen acute kidney injury, so ketorolac should stop. Acetaminophen, carefully titrated fentanyl and a fascial plane catheter are all reasonable parts of a multimodal plan when dosed and monitored correctly.",
    "id": 209
  },
  {
    "domain": "neuro_pain",
    "chapter": 21,
    "question": "A thoracic epidural patient has blood pressure 78/44 with a sensory level at T3 and a stable hemoglobin. Best response?",
    "options": {
      "A": "Continue the current infusion and observe, since hypotension is an expected effect of sympathetic block",
      "B": "Remove the epidural at once and start a morphine infusion instead",
      "C": "Give repeated 2 liter saline boluses until the pressure returns to baseline",
      "D": "Lower or pause the infusion, support pressure with vasopressor and fluid as needed"
    },
    "answer": "D",
    "explanation": "A high block causes vasodilation and bradycardia, treated by reducing the rate with vasopressor and judicious fluid, after checking for other causes. Ignoring marked hypotension risks organ injury. Removing the catheter is unnecessary and timing depends on anticoagulation. Large repeated boluses cause edema.",
    "id": 210
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "A ventilated man, 4 hours after laparotomy, is restless with RASS +2, grimacing and tachycardic on no analgesia. Best first step?",
    "options": {
      "A": "Start a midazolam infusion targeting RASS -4 and hold it until the morning ventilator weaning assessment",
      "B": "Treat pain with an analgesic, look for other causes and reassess before adding sedation",
      "C": "Apply wrist restraints and increase the propofol rate until movement stops",
      "D": "Give haloperidol 5 mg intravenously for presumed delirium and recheck later"
    },
    "answer": "B",
    "explanation": "Analgesia-first care addresses the likely driver and corrects other causes before sedation. Deep benzodiazepine sedation prolongs ventilation and worsens delirium. Restraints and escalating propofol treat movement and ignore pain. A large antipsychotic dose does not treat pain and delirium has not been established.",
    "id": 211
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "An 80-year-old after hip repair is drowsy, inattentive and fluctuating; she was sharp yesterday. What is the best interpretation?",
    "options": {
      "A": "Normal sleepiness after anesthesia that will resolve if she is left to rest",
      "B": "Progression of underlying dementia that needs no new investigation this admission",
      "C": "Primary depression that warrants an antidepressant before further medical evaluation",
      "D": "Hypoactive delirium that needs screening and a search for a medical cause"
    },
    "answer": "D",
    "explanation": "Acute, fluctuating inattention with reduced arousal is hypoactive delirium, which calls for screening and cause-finding. Assuming sleepiness misses a dangerous problem. Dementia progresses slowly, not overnight. Depression does not cause acute fluctuating inattention and treating it first delays evaluation.",
    "id": 212
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "Which patient can be assessed with CAM-ICU right now?",
    "options": {
      "A": "A man at RASS -2 who opens eyes to voice and briefly makes eye contact",
      "B": "A woman at RASS -4 who has no response to voice but moves to painful stimulation during turning",
      "C": "A man at RASS -5 on deep sedation and neuromuscular blockade after surgery",
      "D": "A woman who is comatose from a large intracerebral hemorrhage after bypass"
    },
    "answer": "A",
    "explanation": "CAM-ICU requires a RASS of -3 or lighter, so a patient who responds to voice at -2 can be assessed. Deeply sedated or paralyzed patients at -5 or -4 cannot respond. Coma from hemorrhage is a structural emergency in which delirium screening does not apply.",
    "id": 213
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "A ventilated 70-year-old on propofol at 70 mcg/kg/min for 3 days develops acidosis, high creatine kinase and hyperkalemia. Best action?",
    "options": {
      "A": "Stop propofol, switch sedative and manage propofol-related infusion syndrome urgently",
      "B": "Lower the propofol infusion rate slightly and recheck creatine kinase, potassium and gas with the morning tests",
      "C": "Continue propofol and add a bicarbonate infusion to correct the acidosis overnight",
      "D": "Give a lipid emulsion infusion to treat suspected toxicity from the drug"
    },
    "answer": "A",
    "explanation": "This pattern at high dose for over 48 hours suggests propofol-related infusion syndrome, which requires stopping propofol and supporting organs. Small reductions and delayed rechecks allow progression. Bicarbonate masks acidosis while the cause continues. Lipid emulsion adds to the load and is the treatment for local anesthetic toxicity instead.",
    "id": 214
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "A delirious 75-year-old with Parkinson disease is agitated, trying to climb out of bed. After reorientation fails, what is most appropriate?",
    "options": {
      "A": "Haloperidol 2 mg intravenously every 30 minutes until the agitation stops, with cardiac monitoring",
      "B": "Diazepam 10 mg intravenously to control movement and help him sleep",
      "C": "Search for causes, give home dopaminergic drugs on time and avoid typical antipsychotics",
      "D": "Wrist restraints plus diphenhydramine at bedtime to promote rest"
    },
    "answer": "C",
    "explanation": "Missed dopaminergic therapy and medical causes often drive agitation, and haloperidol can cause severe rigidity in Parkinson disease. Repeated haloperidol is dangerous. A large benzodiazepine dose worsens delirium and breathing. Restraints and an anticholinergic antihistamine increase agitation and confusion.",
    "id": 215
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "Forty-eight hours after trauma surgery, a heavy drinker is tremulous, sweating, hallucinating and intubated. Best approach?",
    "options": {
      "A": "Score CIWA-Ar by observation alone and treat when the total exceeds 20",
      "B": "Titrate benzodiazepines, consider phenobarbital, give thiamine and exclude other causes",
      "C": "Use dexmedetomidine as the sole therapy because it prevents withdrawal seizures",
      "D": "Give haloperidol for hallucinations and delay sedatives until liver tests return"
    },
    "answer": "B",
    "explanation": "Severe withdrawal needs benzodiazepine-based treatment with phenobarbital as an option, thiamine and a search for sepsis or bleeding. CIWA-Ar requires communication and cannot be scored in an intubated patient. Dexmedetomidine does not prevent seizures. Haloperidol lowers seizure threshold and delaying treatment is unsafe.",
    "id": 216
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "A 68-year-old after aortic surgery sleeps poorly. He has no delirium. Which plan is best?",
    "options": {
      "A": "Zolpidem 10 mg at bedtime, with full vital signs and neurologic checks every hour through the night",
      "B": "Midazolam 2 mg at midnight and again at 0300 if he remains awake",
      "C": "Trazodone 100 mg nightly with vital signs every 2 hours.",
      "D": "Cluster night care, reduce light and noise, offer earplugs and consider low-dose melatonin"
    },
    "answer": "D",
    "explanation": "Environmental measures with optional melatonin target causes of poor sleep safely. Zolpidem raises delirium and fall risk and hourly checks fragment sleep. Midazolam does not produce normal sleep and promotes delirium. Diphenhydramine is anticholinergic and noise disrupts rest further.",
    "id": 217
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "A ventilated patient passes safety screening for an awakening trial. What is the correct sequence?",
    "options": {
      "A": "Stop sedatives, keep analgesia, assess wakefulness, then run a spontaneous breathing trial",
      "B": "Run a spontaneous breathing trial on the current sedation, then lighten sedation if the trial succeeds",
      "C": "Stop analgesics and sedatives together and extubate as soon as eyes open",
      "D": "Lower sedation and analgesia by half, then extubate if the patient stays calm."
    },
    "answer": "A",
    "explanation": "Waking first, with pain still treated, lets the breathing trial reflect real ability and pairs well in trials. Testing breathing under heavy sedation underestimates readiness. Removing analgesia causes distress and eye opening is not enough for extubation. Increasing sedation defeats the purpose.",
    "id": 218
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "A patient with delirium receives quetiapine nightly; QTc is now 540 ms with potassium 3.1 mmol/L. Best next step?",
    "options": {
      "A": "Continue quetiapine and recheck the electrocardiogram after 3 days of therapy",
      "B": "Switch to intravenous haloperidol at a higher dose for better delirium control",
      "C": "Stop quetiapine, correct potassium and magnesium and remove other QT-prolonging drugs",
      "D": "Add ondansetron and azithromycin while monitoring the pulse rate overnight"
    },
    "answer": "C",
    "explanation": "A QTc above 500 ms with hypokalemia carries torsades risk, so the drug stops and electrolytes are corrected. Waiting 3 days is dangerous. Intravenous haloperidol also lengthens QT. Ondansetron and azithromycin both prolong the interval further and pulse monitoring misses it.",
    "id": 219
  },
  {
    "domain": "neuro_pain",
    "chapter": 22,
    "question": "Day 4 after colectomy, a calm man becomes newly confused with temperature 38.2 C, heart rate 118 and distension. Priority?",
    "options": {
      "A": "Start haloperidol for delirium and reassess his mental status in the morning",
      "B": "Evaluate for leak or infection urgently and contact the surgeon while treating causes",
      "C": "Attribute the confusion to sleep loss and begin a melatonin, eye mask and earplug protocol tonight",
      "D": "Start lorazepam for presumed alcohol withdrawal because of the elevated pulse"
    },
    "answer": "B",
    "explanation": "New delirium with fever, tachycardia and distension suggests anastomotic leak, so cause-finding and surgical review come first. Antipsychotic treatment hides the warning sign. Sleep measures alone miss sepsis. Treating for withdrawal without a history delays diagnosis and adds sedation.",
    "id": 220
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "Ninety minutes after hip surgery, a 70-year-old is still unresponsive with no focal signs. What should be done first?",
    "options": {
      "A": "Give flumazenil and naloxone in full reversal doses and reassess his response in 30 minutes",
      "B": "Order an MRI of the brain before checking any laboratory results",
      "C": "Check airway, glucose, temperature, blood gas and neuromuscular recovery",
      "D": "Continue observation for several more hours since anesthesia effects vary"
    },
    "answer": "C",
    "explanation": "The first step is to exclude rapidly reversible causes and residual blockade. Full-dose reversal drugs risk seizures, pain and instability and are not a substitute for assessment. MRI takes time and ignores quick causes. Waiting hours without examination risks irreversible injury.",
    "id": 221
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "A patient is weak on the left 6 hours after aortic surgery; he was normal before induction at 0700. It is now 1600. Which time is last known normal?",
    "options": {
      "A": "1600, the time when the left-sided weakness was first noticed and documented by the bedside nurse",
      "B": "0700, when he was last documented as neurologically normal before anesthesia",
      "C": "1000, the estimated time at which the operation was completed in theater",
      "D": "The time he reached the intensive care unit and was first examined"
    },
    "answer": "B",
    "explanation": "The last known normal is the most recent time the patient was observed to be at baseline, which was before induction. Discovery time and ICU arrival overstate the time window and could wrongly qualify him for lytics. The end of surgery was never observed as normal.",
    "id": 222
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "Two days after colectomy, a patient has a middle cerebral artery occlusion on CT angiography 8 hours after last known well. Best approach?",
    "options": {
      "A": "Give intravenous alteplase at the full weight-based dose immediately, because the neurologic deficit is severe",
      "B": "Start a therapeutic heparin infusion to prevent clot extension tonight",
      "C": "Observe and repeat imaging tomorrow since the lytic window has passed",
      "D": "Contact the stroke team urgently about mechanical thrombectomy with perfusion assessment"
    },
    "answer": "D",
    "explanation": "Large vessel occlusion can be treated by thrombectomy up to 24 hours in selected patients, and it avoids lytic bleeding at the fresh wound. Alteplase is past the standard window and risks bleeding at the wound. Heparin is not acute treatment and adds hemorrhage risk. Delay forfeits salvageable brain.",
    "id": 223
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "A patient on warfarin for a mechanical valve has a new intracerebral hemorrhage and INR 3.2. What is the best immediate reversal?",
    "options": {
      "A": "Four-factor prothrombin complex concentrate plus intravenous vitamin K",
      "B": "Fresh frozen plasma alone at a slow rate over the next 12 hours",
      "C": "Protamine given in proportion to the weekly total warfarin dose",
      "D": "Idarucizumab 5 g followed by repeat coagulation testing in the morning"
    },
    "answer": "A",
    "explanation": "Prothrombin complex with vitamin K gives rapid and sustained reversal of warfarin. Plasma alone is slower and needs large volumes. Protamine reverses heparin and not warfarin. Idarucizumab is specific for dabigatran, so it would not correct the INR.",
    "id": 224
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "A convulsive seizure has lasted 6 minutes. Glucose is 130 mg/dL and intravenous access is present. Best next drug?",
    "options": {
      "A": "Phenytoin loading dose as the first agent before any benzodiazepine",
      "B": "Rocuronium to stop the movements while arranging an electroencephalogram later",
      "C": "Lorazepam 0.1 mg/kg up to 4 mg intravenously, repeated once if needed",
      "D": "Lorazepam 1 mg intravenously and wait 20 minutes before repeating it"
    },
    "answer": "C",
    "explanation": "Adequate benzodiazepine dosing is first-line treatment for status epilepticus. A second-line drug follows, not precedes it. Paralysis hides ongoing seizure activity without stopping it. A 1 mg dose with long waits undertreats and prolongs status.",
    "id": 225
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "Convulsions stopped after lorazepam and levetiracetam, but the patient remains unresponsive 40 minutes later. Best action?",
    "options": {
      "A": "Attribute the unresponsiveness to postictal sleep and recheck in the morning with routine observations",
      "B": "Arrange urgent continuous electroencephalography to exclude nonconvulsive status epilepticus",
      "C": "Give a second loading dose of lorazepam every 10 minutes until awake",
      "D": "Obtain a chest radiograph and start broad antibiotics before neurologic tests"
    },
    "answer": "B",
    "explanation": "Persistent unresponsiveness after seizures may be nonconvulsive status, which only EEG detects. Assuming sleep can miss ongoing injury. Repeated benzodiazepine without a diagnosis causes respiratory depression. Antibiotics may be needed if infection is suspected but do not answer the neurologic question.",
    "id": 226
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "A patient 5 days after liver transplant has headache, visual blurring, hypertension and a seizure, with high tacrolimus level. Most likely cause?",
    "options": {
      "A": "Posterior reversible encephalopathy syndrome related to tacrolimus and hypertension",
      "B": "Acute embolic stroke in the anterior circulation from a new and unrecognized atrial fibrillation episode",
      "C": "Hypoglycemia from a failing graft with a normal measured glucose level",
      "D": "Nonspecific postoperative delirium from sleep loss in the intensive care unit"
    },
    "answer": "A",
    "explanation": "Calcineurin inhibitor exposure with hypertension, visual symptoms and seizure points to posterior reversible encephalopathy, confirmed by MRI. Anterior embolic stroke usually causes focal motor or language loss. A normal glucose excludes hypoglycemia. Sleep-related delirium would not cause a seizure with visual change.",
    "id": 227
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "A woman 1 day postpartum after cesarean delivery has severe headache, blood pressure 172/112 and a seizure. Best immediate therapy?",
    "options": {
      "A": "Levetiracetam loading dose alone, with a further blood pressure and neurologic review in 4 hours",
      "B": "Phenytoin and a high-dose diuretic to reduce cerebral edema rapidly",
      "C": "Sedation with propofol while waiting for an outpatient neurology opinion",
      "D": "Magnesium sulfate load and infusion with urgent antihypertensive treatment and obstetric review"
    },
    "answer": "D",
    "explanation": "This is eclampsia, for which magnesium is the drug of choice and severe hypertension needs rapid treatment. Levetiracetam alone misses the disease-specific therapy and delays pressure control. Phenytoin is inferior to magnesium and diuretics do not treat it. Waiting for outpatient advice is dangerous.",
    "id": 228
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "Three days after a large right hemispheric infarct, a 55-year-old grows drowsy with a new larger right pupil. Best next step?",
    "options": {
      "A": "Repeat CT, begin osmotic therapy and consult neurosurgery for decompressive surgery",
      "B": "Start therapeutic anticoagulation to limit further infarct expansion",
      "C": "Give a dose of hypotonic fluid and recheck the pupil in 1 hour",
      "D": "Increase sedation and reassess after a routine electroencephalogram tomorrow"
    },
    "answer": "A",
    "explanation": "Malignant edema with a pupil change needs urgent imaging, medical bridging and decompressive hemicraniectomy, which benefits patients 60 or younger. Hypotonic fluid worsens edema. Anticoagulation risks hemorrhagic conversion. More sedation masks the examination and delays surgery.",
    "id": 229
  },
  {
    "domain": "neuro_pain",
    "chapter": 23,
    "question": "A patient after spine surgery with a lumbar drain becomes drowsy with headache and more drainage than ordered. First action?",
    "options": {
      "A": "Open the drain further to relieve pressure and recheck consciousness hourly",
      "B": "Clamp the drain, call the surgeon and obtain urgent head imaging",
      "C": "Give opioid analgesia and repeat the neurologic exam after sleep",
      "D": "Remove the drain at the bedside and apply a tight dressing"
    },
    "answer": "B",
    "explanation": "Overdrainage can cause subdural or cerebellar hemorrhage, so drainage stops and imaging with surgical review follows. Opening it further worsens the problem. Opioids mask neurologic change. Removing the drain without a surgical plan loses control and risks complications.",
    "id": 230
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "Nine hours after knee replacement, a well 72-year-old has temperature 38.2 C, normal pressure and a clean wound. Best action?",
    "options": {
      "A": "Start piperacillin-tazobactam and vancomycin until cultures from the wound are negative",
      "B": "Order CT of the chest, abdomen and pelvis with contrast to find an occult source",
      "C": "Examine, review medications and lines, and observe without routine antibiotics",
      "D": "Attribute the fever to atelectasis and treat with incentive spirometry alone."
    },
    "answer": "C",
    "explanation": "Early low fever in a well patient is usually inflammatory, so examine and watch. Broad antibiotics add harm without evidence of infection. Extensive imaging on day 1 is low yield. Atelectasis is a poor explanation and closing the search could miss a developing problem.",
    "id": 231
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "Six hours after bowel surgery, a wound is severely painful with dusky skin, bullae and crepitus; heart rate 140. Priority?",
    "options": {
      "A": "Call the surgeon for immediate debridement while starting broad therapy including clindamycin",
      "B": "Arrange contrast CT of the abdomen first and start antibiotics once the radiology report has returned",
      "C": "Open one suture, send a swab and begin oral cephalexin with observation",
      "D": "Apply cold compresses and increase analgesia before reassessing in 4 hours"
    },
    "answer": "A",
    "explanation": "Pain out of proportion with bullae and crepitus in the first day suggests necrotizing infection, which needs emergency surgery and broad therapy with toxin suppression. Waiting for CT delays debridement. A swab with oral drug treats a superficial problem. Compresses and analgesia hide progression.",
    "id": 232
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "A ventilated patient on day 6 has fever, new infiltrate and purulent secretions. What is the best next step before changing antibiotics?",
    "options": {
      "A": "Send pooled secretions from the mouth and ventilator tubing for culture before changing any drug",
      "B": "Obtain a lower respiratory sample and blood cultures, then start empiric therapy",
      "C": "Wait 48 hours to see whether the infiltrate progresses on repeat radiograph",
      "D": "Start antifungal therapy since Candida is often seen in tracheal aspirates"
    },
    "answer": "B",
    "explanation": "Lower respiratory and blood samples before therapy guide narrowing, with prompt empiric coverage in suspected ventilator pneumonia. Mouth and tubing samples reflect colonization. Waiting risks deterioration. Candida in airway secretions usually represents colonization and does not warrant antifungals alone.",
    "id": 233
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "A patient with a central line has fever; catheter culture becomes positive 3 hours before the peripheral one with S. aureus. Best management?",
    "options": {
      "A": "Keep the central line in place, give 5 days of vancomycin and repeat cultures if the fever returns",
      "B": "Lock the line with antibiotic solution and continue using it for infusions",
      "C": "Treat as contaminant since a single organism grew from the catheter sample",
      "D": "Remove the line, echocardiogram, repeat cultures and treat for at least 14 days"
    },
    "answer": "D",
    "explanation": "S. aureus line bacteremia requires removal, echocardiography, clearance cultures and at least 2 weeks of therapy. A 5-day course with the line retained invites relapse and endocarditis. A lock is not suitable for S. aureus. This organism is a true pathogen.",
    "id": 234
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "A patient with a long-standing urinary catheter has cloudy urine with bacteria but no fever or symptoms. Best action?",
    "options": {
      "A": "Start a 7-day antibiotic course now to prevent a later bloodstream infection",
      "B": "Send repeated urine cultures daily until the bacteria are no longer found",
      "C": "Do not treat; review catheter need and remove it when possible",
      "D": "Irrigate the bladder with antibiotic solution through the catheter each shift"
    },
    "answer": "C",
    "explanation": "Asymptomatic bacteriuria with a catheter does not need antibiotics; early removal is the key step. Treating it breeds resistance. Serial cultures encourage overtreatment. Antibiotic irrigation has no role and adds exposure.",
    "id": 235
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "A man on antibiotics after surgery has ileus, distension, hypotension and white count 32,000; C. difficile toxin is positive. Best therapy?",
    "options": {
      "A": "Oral vancomycin by nasogastric tube, intravenous metronidazole, rectal vancomycin and surgical review",
      "B": "Fidaxomicin once daily for 5 days with loperamide to reduce the output",
      "C": "Intravenous vancomycin alone at weight-based dosing with daily clinical reassessment",
      "D": "Metronidazole by mouth at 250 mg twice daily and continue the other antibiotics"
    },
    "answer": "A",
    "explanation": "This is fulminant disease needing high-dose enteral vancomycin, intravenous metronidazole, rectal therapy for ileus and early surgical involvement. Short fidaxomicin with an antimotility agent is inadequate and risky. Intravenous vancomycin does not reach the colon. Low-dose oral metronidazole undertreats.",
    "id": 236
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "A colorectal patient received cefazolin and metronidazole at induction, and is well on day 1 with drains. What should happen to antibiotics?",
    "options": {
      "A": "Continue both until the last surgical drain has been removed from the abdomen",
      "B": "Change to piperacillin-tazobactam for 7 days to cover resistant organisms",
      "C": "Continue for 5 days because bowel contents contaminated the operative field",
      "D": "Stop, since prophylaxis ends at closure or within 24 hours without infection"
    },
    "answer": "D",
    "explanation": "Clean-contaminated surgery needs no further doses once closed, at most 24 hours. Drains do not justify continued prophylaxis. Broader longer therapy adds resistance and C. difficile risk. A clean-contaminated operation is not established infection.",
    "id": 237
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "After drainage of a postoperative abscess, a stable man improves; cultures show susceptible E. coli. What is the best antibiotic plan?",
    "options": {
      "A": "Continue a carbapenem for 3 weeks until the CT appearance is normal",
      "B": "Narrow to a targeted agent with a planned short course of about 4 days",
      "C": "Stop all antibiotics immediately because the drain removed all the infected material",
      "D": "Keep the broad regimen unchanged until the temperature and white cell count have both returned to normal"
    },
    "answer": "B",
    "explanation": "After adequate source control, narrow therapy and a short fixed course work well. Three weeks of carbapenem for a susceptible organism adds harm. Stopping at once ignores residual infection. Waiting for the count to normalize extends exposure without proven benefit.",
    "id": 238
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "A patient with ventilator pneumonia is on vancomycin. MRSA nasal PCR is negative and cultures grow Klebsiella. What is best?",
    "options": {
      "A": "Stop vancomycin and narrow therapy to cover Klebsiella based on susceptibilities",
      "B": "Continue vancomycin for 7 days since nasal tests do not apply to the lung",
      "C": "Add linezolid to the vancomycin to cover MRSA more reliably in pneumonia",
      "D": "Repeat the nasal test daily and stop vancomycin once 3 consecutive results are negative"
    },
    "answer": "A",
    "explanation": "A negative nasal PCR with another organism makes MRSA pneumonia very unlikely, so stop vancomycin and narrow. Continuing it adds kidney risk. Adding linezolid duplicates cover. Repeated testing wastes time without changing care.",
    "id": 239
  },
  {
    "domain": "infection_gi",
    "chapter": 24,
    "question": "A penicillin-labeled patient, who had a mild childhood rash, needs prophylaxis before hip fixation. What is the best choice?",
    "options": {
      "A": "Vancomycin alone given as the incision is made, without further allergy questions",
      "B": "Clindamycin and gentamicin together, since all beta-lactams must be avoided",
      "C": "Cefazolin, weight-based, within 60 minutes before incision after clarifying the history",
      "D": "Cefazolin only after formal skin testing, delaying surgery until it is done."
    },
    "answer": "C",
    "explanation": "A remote mild rash does not contraindicate cefazolin, which has a dissimilar side chain and is the preferred agent. Vancomycin at incision is too late and inferior. Avoiding all beta-lactams is unnecessary. Omitting prophylaxis raises infection risk in an implant operation.",
    "id": 240
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "A 68-year-old man, 5 days after sigmoid colectomy, has MAP 56 mm Hg, lactate 4.6 mmol per liter and feculent drain output. What is the priority?",
    "options": {
      "A": "Observe the drain output for 6 more hours while continuing maintenance fluid alone",
      "B": "Order a repeat procalcitonin level and wait for the trend before antimicrobials",
      "C": "Give antimicrobials and fluid now, start norepinephrine, and call for source control",
      "D": "Restore normal blood pressure fully before anyone discusses returning to surgery"
    },
    "answer": "C",
    "explanation": "This is septic shock from a probable leak, so resuscitation, immediate antimicrobials and surgical source control proceed together. Watching the drain for hours delays care, waiting on procalcitonin withholds drugs from a patient in shock, and demanding full stability first ignores that stability may require removing the source.",
    "id": 241
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "A septic woman after bowel resection has MAP 62 mm Hg on norepinephrine 0.35 mcg per kg per minute after adequate fluid. What should be added?",
    "options": {
      "A": "Vasopressin infusion at 0.03 units per minute alongside the current norepinephrine",
      "B": "Dopamine infusion titrated upward to restore blood pressure and improve kidney perfusion",
      "C": "Phenylephrine infusion as the replacement drug for norepinephrine to limit tachycardia",
      "D": "Another 3 liters of 0.9 percent saline given rapidly over the next hour"
    },
    "answer": "A",
    "explanation": "Adding vasopressin at a fixed dose is the recommended second step when norepinephrine needs are rising. Dopamine causes more arrhythmias and does not protect kidneys, replacing norepinephrine with phenylephrine reduces cardiac output support, and large further saline after adequate filling worsens edema and acidosis.",
    "id": 242
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "A man with septic shock after perforated ulcer repair needs norepinephrine 0.4 mcg per kg per minute for 6 hours. Which adjunct fits?",
    "options": {
      "A": "Dexamethasone 40 mg IV daily for 10 days to suppress the inflammatory response",
      "B": "Methylprednisolone 1 g IV daily for 3 days until the shock has resolved",
      "C": "Fludrocortisone alone by nasogastric tube without any glucocorticoid replacement therapy",
      "D": "Hydrocortisone 50 mg IV every 6 hours while vasopressor needs persist"
    },
    "answer": "D",
    "explanation": "Low-dose hydrocortisone at 200 mg daily shortens shock in patients with sustained vasopressor need. High-dose dexamethasone and pulse methylprednisolone raise infection and wound risk without benefit, and fludrocortisone alone gives no glucocorticoid effect and depends on gut absorption.",
    "id": 243
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "A stable 72-year-old on day 3 after hernia repair has fever 38.4 C, normal pressure, lactate 1.2 and unclear findings. What is best?",
    "options": {
      "A": "Start meropenem, vancomycin and micafungin immediately without any further evaluation",
      "B": "Assess quickly for other causes and start antimicrobials within 3 hours if infection stays likely",
      "C": "Repeat temperature and white count in 12 hours before cultures or antimicrobials.",
      "D": "Order contrast CT and hold all other evaluation until it is reported."
    },
    "answer": "B",
    "explanation": "Without shock and with uncertain infection, a rapid evaluation is appropriate, with antimicrobials within 3 hours if concern persists. Triple broad therapy at once overtreats a stable patient, waiting for a higher temperature delays diagnosis, and fever alone is no indication for laparotomy.",
    "id": 244
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "A 90 kg septic patient after nephrectomy has creatinine 2.8 mg per dL. Piperacillin-tazobactam is ordered. How should the first dose be handled?",
    "options": {
      "A": "Reduce the first dose by half because the elevated creatinine predicts drug accumulation",
      "B": "Give the full loading dose now and adjust later maintenance doses for kidney function",
      "C": "Delay the first dose until nephrology calculates the precise creatinine clearance value",
      "D": "Replace the drug with an oral agent because oral dosing is safer for kidneys"
    },
    "answer": "B",
    "explanation": "Sepsis enlarges the volume of distribution, so a full first dose is needed regardless of kidney function, with later adjustment. Halving the loading dose risks underexposure, waiting for calculations delays treatment, and oral therapy gives unreliable absorption in shock.",
    "id": 245
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "Four days after drainage of a perforated appendix with good source control, a patient is afebrile, eating and improving. What about antimicrobials?",
    "options": {
      "A": "Continue therapy until the white cell count is below 8,000 on three days",
      "B": "Change to broader coverage now to prevent resistant organisms from emerging later",
      "C": "Extend the course to 14 days because every intra-abdominal infection needs that",
      "D": "Stop now, as 4 days is adequate after source control"
    },
    "answer": "D",
    "explanation": "With a controlled source and clinical improvement, a course of about 4 days performs like longer courses. Waiting for a specific white count prolongs exposure, broadening in an improving patient drives resistance, and 14 days applies to problems such as Staphylococcus aureus bacteremia rather than controlled appendicitis.",
    "id": 246
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "A catheterized patient on day 9 has blood cultures growing Staphylococcus aureus. Fever resolved after vancomycin. What is the correct plan?",
    "options": {
      "A": "Remove the catheter, repeat cultures until clear, obtain echocardiography and treat at least 14 days",
      "B": "Keep the catheter in place and treat for 5 days since the fever has resolved",
      "C": "Stop vancomycin today and call the organism a contaminant from the skin surface",
      "D": "Exchange the catheter over a guidewire and give a single additional dose of vancomycin"
    },
    "answer": "A",
    "explanation": "Staphylococcus aureus bacteremia demands catheter removal, documented clearance, a search for endocarditis and at least 14 days of therapy. A short course with the catheter kept invites relapse, this organism is not dismissed as a contaminant, and a guidewire exchange leaves the infected tract.",
    "id": 247
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "Two days after percutaneous abscess drainage, a patient still has fever and rising norepinephrine needs. What is the best next step?",
    "options": {
      "A": "Add scheduled antipyretics and continue the current antimicrobial plan for 5 more days",
      "B": "Stop all antimicrobials because persistent fever proves the diagnosis was not infection",
      "C": "Repeat imaging and discuss further source control with the surgeon",
      "D": "Increase the hydrocortisone dose to 100 mg every 4 hours to control inflammation"
    },
    "answer": "C",
    "explanation": "Worsening shock after drainage suggests residual or new infection, so imaging and a surgical discussion come first. Antipyretics hide the signal, stopping drugs in a deteriorating patient is unsafe, and more steroid masks the problem and raises complications.",
    "id": 248
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "A septic patient with recent liver transplant takes tacrolimus. Fluconazole is being considered for Candida in the drain. What is essential?",
    "options": {
      "A": "Hold tacrolimus for the antifungal course and restart at the old dose.",
      "B": "Give the antifungal without checks since it has no effect on immunosuppressant levels",
      "C": "Double the tacrolimus dose in advance to offset enhanced clearance from the antifungal",
      "D": "Monitor tacrolimus levels closely and reduce the dose as azole inhibition raises exposure"
    },
    "answer": "D",
    "explanation": "Azoles inhibit the enzymes that clear tacrolimus, so levels rise and dose reduction with monitoring is needed. Stopping tacrolimus risks rejection, assuming no interaction is false, and doubling the dose would cause serious toxicity.",
    "id": 249
  },
  {
    "domain": "infection_gi",
    "chapter": 25,
    "question": "A 79-year-old frail woman with a third leak and septic shock has a surgeon offering reoperation. Her wishes are unknown. What comes first?",
    "options": {
      "A": "Proceed to surgery under emergency consent and discuss goals afterward.",
      "B": "Meet the family and surrogate urgently about goals while resuscitation and antimicrobials continue",
      "C": "Continue medical therapy alone and defer the goals talk until she can speak.",
      "D": "Delay antimicrobials until the family decides whether the patient wants full treatment"
    },
    "answer": "B",
    "explanation": "An urgent goals discussion with the surrogate, while time-sensitive treatment continues, respects her values without losing the chance to act. Operating without discussion ignores her preferences, withdrawing support on assumption is unsafe, and holding antimicrobials causes harm while the family deliberates.",
    "id": 250
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "A 70-year-old woman on day 6 after low anterior resection has new atrial fibrillation, temperature 38.0 C and a rising CRP. What is the best next step?",
    "options": {
      "A": "Start amiodarone for rate and rhythm control and reassess the abdomen if fever persists for 2 more days",
      "B": "Order a chest radiograph and begin treatment for presumed hospital pneumonia before considering the abdomen",
      "C": "Obtain an echocardiogram and begin therapeutic anticoagulation while awaiting the cardiology opinion",
      "D": "Examine the abdomen, call the surgeon and obtain contrast CT for leak"
    },
    "answer": "D",
    "explanation": "A late arrhythmia with fever and rising CRP after pelvic anastomosis suggests leak, so examination, surgical contact and CT come first. Treating rhythm while watching the abdomen loses time, assuming pneumonia anchors on the wrong organ, and anticoagulation before excluding surgery may complicate an operation.",
    "id": 251
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "A ventilated man after ruptured aneurysm repair has a tense abdomen, urine 10 mL per hour and rising airway pressures. What is the first test?",
    "options": {
      "A": "Obtain a plain abdominal radiograph to measure the degree of bowel gas distension today",
      "B": "Measure bladder pressure in the supine position at end expiration with 25 mL saline",
      "C": "Read the central venous pressure to judge whether more intravenous fluid is now required",
      "D": "Serum creatinine repeated in 6 hours before any change in the current management"
    },
    "answer": "B",
    "explanation": "The picture suggests abdominal compartment syndrome, confirmed by correct bladder pressure measurement. A radiograph does not measure pressure, central venous pressure is falsely raised by abdominal hypertension, and waiting for creatinine delays urgent decompression.",
    "id": 252
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "A woman with severe pancreatitis has IAP 24 mm Hg, new kidney injury and poor oxygenation despite tubes, sedation and diuresis. What next?",
    "options": {
      "A": "Continue the current medical plan and remeasure the abdominal pressure once each morning",
      "B": "Give a further 2 liter saline bolus to restore kidney perfusion pressure and urine output",
      "C": "Request urgent surgical review for decompressive laparotomy without delay",
      "D": "Raise the head of the bed to 60 degrees to lower abdominal pressure"
    },
    "answer": "C",
    "explanation": "Pressure above 20 mm Hg with organ dysfunction despite medical measures is compartment syndrome needing decompression. Daily remeasurement permits further injury, large saline volumes worsen edema and pressure, and steep head elevation commonly raises intra-abdominal pressure.",
    "id": 253
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "During the first night with an open abdomen after trauma, the negative pressure canister fills with 600 mL of bright blood in one hour. What is the priority?",
    "options": {
      "A": "Call the surgeon now, order blood and treat active hemorrhage",
      "B": "Change the canister and record the output again at the next shift handover",
      "C": "Increase the suction pressure so that the fluid clears from the abdomen faster",
      "D": "Turn the suction off and observe until the morning round for further evidence"
    },
    "answer": "A",
    "explanation": "Rapid bright blood is active bleeding requiring the surgeon and transfusion immediately. Waiting for handover risks exsanguination, raising suction can worsen blood loss, and switching off suction with observation hides bleeding and delays operative control.",
    "id": 254
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "A stable man has a 5 cm collection next to a colonic anastomosis on CT, with mild pain and no peritonitis. What is the best approach?",
    "options": {
      "A": "Emergency laparotomy and end colostomy because any fluid near a join is a leak",
      "B": "Antimicrobials alone for 3 weeks without any drainage or repeat clinical examination",
      "C": "Antimicrobials, image-guided percutaneous drainage and close repeated reassessment by the surgeon",
      "D": "Oral antimicrobials and discharge home with a follow-up appointment arranged in 4 weeks"
    },
    "answer": "C",
    "explanation": "A contained collection in a stable patient suits drainage with antimicrobials and frequent review. Laparotomy is excessive here, drugs alone without review miss failure, and sending the patient home with an untreated 5 cm collection is unsafe.",
    "id": 255
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "A 76-year-old after open aortic repair has bloody diarrhea on day 2 with rising lactate. What is the best next test?",
    "options": {
      "A": "Flexible sigmoidoscopy at the bedside to assess for colonic ischemia promptly",
      "B": "Stool culture and observation, assuming an infectious colitis from antimicrobial exposure",
      "C": "Barium enema to outline the colon and identify any narrowed or damaged segment",
      "D": "Capsule endoscopy to survey the entire small bowel for a source of blood"
    },
    "answer": "A",
    "explanation": "Early bloody diarrhea after aortic surgery indicates colonic ischemia, and bedside sigmoidoscopy confirms it quickly. Stool culture alone misses ischemia, barium risks peritonitis with perforation, and capsule endoscopy is slow and irrelevant to the colon.",
    "id": 256
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "Bowel was stapled off during damage control surgery. On day 2 a nurse asks whether to start nasogastric feeding. What should be done?",
    "options": {
      "A": "Start standard feeds at 20 mL per hour to protect the intestinal lining",
      "B": "Withhold enteral feeding until continuity is restored and plan parenteral support if delayed",
      "C": "Start feeds into the distal stapled limb through the existing drain tubing",
      "D": "Give high-protein oral supplements once sedation is lightened enough for swallowing"
    },
    "answer": "B",
    "explanation": "Feeding into a discontinuous gut distends a stapled end and risks rupture, so feeds wait for restored continuity with parenteral support if needed. Low-rate feeds, drain tubing infusion and oral supplements all send nutrients into bowel that cannot pass them.",
    "id": 257
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "A patient with an enteroatmospheric fistula puts out 1,500 mL daily with falling sodium and weight. What is the first priority?",
    "options": {
      "A": "Return to theater within 48 hours to suture the fistula closed within the open wound",
      "B": "Allow a normal diet so the fistula closes through improved gut stimulation",
      "C": "Restrict oral and intravenous fluid to match urine output only.",
      "D": "Control sepsis, protect skin, replace losses and feed"
    },
    "answer": "D",
    "explanation": "Initial fistula care stabilizes infection, skin, fluid and nutrition before delayed repair. Early operation in hostile tissue fails, a normal diet raises output and losses, and withholding fluids produces dehydration and kidney injury.",
    "id": 258
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "A pregnant woman at 30 weeks, 4 days after appendectomy, has fever and worsening pain. Ultrasound is nondiagnostic and MRI unavailable. What is appropriate?",
    "options": {
      "A": "Repeat ultrasound daily and avoid CT until after delivery.",
      "B": "Obtain CT when needed for maternal diagnosis, with obstetric and surgical input",
      "C": "Treat blindly with antimicrobials for 2 weeks without further investigation of the abdomen",
      "D": "Proceed to diagnostic laparotomy without any further imaging of the abdomen."
    },
    "answer": "B",
    "explanation": "A necessary CT should not be withheld when maternal health depends on it, using a tailored protocol and team input. Refusing imaging delays source control, blind antimicrobials may miss an abscess, and delivery for imaging alone is not justified.",
    "id": 259
  },
  {
    "domain": "infection_gi",
    "chapter": 26,
    "question": "After decompressive laparotomy for compartment syndrome, the anesthetist prepares. Which event should the team expect at the moment of opening?",
    "options": {
      "A": "Sudden hypertension requiring immediate infusion of a short-acting vasodilator drug",
      "B": "Immediate recovery of urine output to normal without further support needed",
      "C": "Sharp fall in blood pressure as reperfusion occurs, needing volume and vasopressor",
      "D": "Marked rise in airway pressure that requires larger tidal volumes to overcome"
    },
    "answer": "C",
    "explanation": "Releasing the pressure causes vascular dilation and washout of metabolites, so hypotension and arrhythmia may follow. Hypertension is not the usual response, kidney recovery takes time if it occurs, and airway pressures usually fall rather than rise after opening.",
    "id": 260
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "A 69-year-old on day 3 after colectomy has distension, vomiting, no flatus and potassium 3.0 mmol per liter. CT shows no transition point. What is best?",
    "options": {
      "A": "Give neostigmine 2 mg intravenously on the ward and observe the patient over the next hour",
      "B": "Decompress with a nasogastric tube, replace electrolytes and reduce opioid exposure promptly",
      "C": "Advance to a regular diet with scheduled chewing gum to stimulate bowel movement through normal eating",
      "D": "Return to the operating room now to divide presumed adhesions in the abdomen"
    },
    "answer": "B",
    "explanation": "This is ileus without obstruction, so decompression, electrolyte correction and opioid sparing are correct. Unmonitored neostigmine is unsafe and targets colonic pseudo-obstruction, forced feeding with vomiting risks aspiration, and surgery is not indicated without a mechanical cause or peritonitis.",
    "id": 261
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "An 80-year-old after hip surgery has a 13 cm cecum on CT with no obstruction, after 3 days of conservative care. What is the next step?",
    "options": {
      "A": "Give oral lactulose every 4 hours with a daily enema to soften stool and relieve the dilation",
      "B": "Continue bed rest and repeat the abdominal film again after a further 5 days",
      "C": "Proceed directly to total colectomy because medical therapy does not work for this",
      "D": "Give neostigmine 2 mg slowly with cardiac monitoring and atropine ready at bedside"
    },
    "answer": "D",
    "explanation": "A very large cecum failing supportive care warrants monitored neostigmine. Lactulose adds gas, waiting 5 more days invites perforation, and colectomy is reserved for ischemia, perforation or failure of medical and endoscopic treatment.",
    "id": 262
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "A ventilated patient after ruptured aneurysm repair, on vasopressor with INR 1.8, has no contraindications. What about stress ulcer prophylaxis?",
    "options": {
      "A": "Withhold prophylaxis because acid suppression is unhelpful in any ventilated surgical patient",
      "B": "Give a high-dose proton pump inhibitor infusion at 8 mg per hour for prevention",
      "C": "Give pantoprazole 40 mg daily while the risk factors remain, then stop it",
      "D": "Use sucralfate together with two acid suppressants until hospital discharge occurs"
    },
    "answer": "C",
    "explanation": "Shock and coagulopathy on a ventilator justify standard-dose prophylaxis that ends when risk resolves. Withholding it ignores real risk, high-dose infusion is for active ulcer bleeding, and stacking several agents to discharge adds harm without benefit.",
    "id": 263
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "A man with cirrhosis vomits fresh blood on day 2 after hernia repair. He is hypotensive. Which drug set should start with resuscitation?",
    "options": {
      "A": "Octreotide bolus and infusion plus ceftriaxone, then urgent endoscopy for banding",
      "B": "Pantoprazole tablets alone and a routine endoscopy arranged for the following week",
      "C": "Vitamin K and large plasma volumes until the INR reaches a normal value",
      "D": "Give red cells to hemoglobin of 9 to 10 g/dL and defer terlipressin until endoscopy."
    },
    "answer": "A",
    "explanation": "Suspected variceal bleeding calls for vasoactive drug, antibiotic and urgent endoscopy. Oral acid suppression with delayed endoscopy is inadequate, large plasma volumes raise portal pressure without fixing hemostasis, and over-transfusion increases rebleeding.",
    "id": 264
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "A 64-year-old has melena and hemoglobin 7.8 g per dL, 2 days after knee replacement, stable, with no heart disease. What is correct?",
    "options": {
      "A": "Transfuse 4 units of red cells immediately to restore a hemoglobin above 12",
      "B": "Delay endoscopy for 5 days until the patient has been fully mobilized",
      "C": "Restart full-dose anticoagulation today to prevent venous thrombosis after joint surgery",
      "D": "Start high-dose proton pump inhibitor and arrange endoscopy within 24 hours"
    },
    "answer": "D",
    "explanation": "Stable upper gastrointestinal bleeding is managed with high-dose acid suppression and endoscopy within 24 hours. Transfusing to very high levels is harmful, waiting 5 days misses the window, and full anticoagulation during active bleeding risks major hemorrhage.",
    "id": 265
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "After cardiac arrest during surgery, a patient has AST 3,200 units per liter on day 2 with low-output heart failure. What is most likely?",
    "options": {
      "A": "Viral hepatitis acquired from blood products given during the operation",
      "B": "Ischemic hepatitis from low flow and venous congestion of the liver",
      "C": "Acute cholecystitis without gallstones causing massive hepatocyte destruction",
      "D": "Bile duct injury from the procedure with obstruction of the biliary tree"
    },
    "answer": "B",
    "explanation": "A rapid transaminase surge after low flow and congestion fits ischemic hepatitis. Transfusion hepatitis incubates for weeks, acalculous cholecystitis gives mainly cholestatic changes, and duct injury raises bilirubin and alkaline phosphatase rather than very high transaminases.",
    "id": 266
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "A ventilated burn-surgery patient on parenteral nutrition has new fever and a thick-walled distended gallbladder on ultrasound. What is the best step?",
    "options": {
      "A": "Cholecystostomy drainage with antimicrobials, discussed with the surgeon without delay",
      "B": "Magnetic resonance imaging next week to confirm the finding before any intervention",
      "C": "Ursodiol by nasogastric tube alone and repeat ultrasound after 2 weeks",
      "D": "Stop all nutrition permanently and give high-dose steroids for gallbladder inflammation"
    },
    "answer": "A",
    "explanation": "Acalculous cholecystitis in the critically ill is treated with drainage and antimicrobials, often percutaneously. Waiting a week risks gangrene and perforation, ursodiol does not treat an infected distended gallbladder, and stopping nutrition with steroids addresses nothing.",
    "id": 267
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "A patient on day 4 after surgery took over 6 g of acetaminophen daily from 3 products and now has INR 2.0 and AST 2,400. What is urgent?",
    "options": {
      "A": "Continue acetaminophen at a lower dose and repeat liver tests next week",
      "B": "Draw an acetaminophen level and give N-acetylcysteine only if above the nomogram line.",
      "C": "Give fresh frozen plasma and observe without any specific antidote therapy",
      "D": "Stop acetaminophen and give intravenous N-acetylcysteine, then contact a liver center"
    },
    "answer": "D",
    "explanation": "Excess acetaminophen with liver injury requires stopping the drug and giving the antidote, with transplant center advice when coagulopathy appears. Continuing the drug adds injury, charcoal does not help days later, and plasma hides the INR trend.",
    "id": 268
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "A patient with cirrhosis becomes confused on day 3 after umbilical repair. He is constipated and on lorazepam. What is the best first approach?",
    "options": {
      "A": "Restrict dietary protein severely and increase lorazepam to control the agitation",
      "B": "Give haloperidol infusion at high dose and keep the sedative schedule unchanged",
      "C": "Seek triggers, stop the benzodiazepine and give lactulose once surgeon agrees",
      "D": "Order liver transplantation listing before any evaluation of precipitating causes"
    },
    "answer": "C",
    "explanation": "Encephalopathy care searches for precipitants, removes sedatives and uses lactulose with surgical agreement. Protein restriction worsens wasting, more sedation deepens encephalopathy, and listing is not the first step before correcting a likely trigger.",
    "id": 269
  },
  {
    "domain": "infection_gi",
    "chapter": 27,
    "question": "A woman on day 2 after a right hepatectomy has INR 2.2, bilirubin rising and falling urine. Doppler shows poor portal flow. Who should act first?",
    "options": {
      "A": "Call the hepatic surgeon now, since vascular inflow may need urgent correction",
      "B": "Start N-acetylcysteine and repeat the Doppler study in 24 hours.",
      "C": "Give plasma to correct INR and repeat the Doppler study next week",
      "D": "Start therapeutic heparin and reassess the laboratory values in the morning."
    },
    "answer": "A",
    "explanation": "Poor inflow after resection is a surgical emergency that may be reversible. Waiting for formal criteria loses the window, plasma hides the trend without fixing flow, and ward transfer removes monitoring from an unstable remnant liver.",
    "id": 270
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "Thirty hours after open hernia repair, a man has severe wound pain, dusky skin, crepitus and blood pressure 82/48 mm Hg. What is the priority?",
    "options": {
      "A": "Resuscitate, give broad antimicrobials with clindamycin and arrange emergency surgical debridement",
      "B": "Obtain magnetic resonance imaging first so that the depth and extent of disease are defined",
      "C": "Start oral cephalexin and mark the redness to reassess the wound at morning rounds",
      "D": "Apply warm compresses and increase opioid dosing until the pain settles overnight"
    },
    "answer": "A",
    "explanation": "This is necrotizing soft tissue infection with shock, so resuscitation, antimicrobials including a toxin suppressor and debridement cannot wait. Imaging delays surgery, an oral agent with morning review is grossly inadequate, and compresses with more opioid hide the signal.",
    "id": 271
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "On day 7 after laparotomy, a nurse finds pink fluid soaking the dressing after the patient coughs. What is the next step?",
    "options": {
      "A": "Probe the incision deeply with a sterile swab to locate the source of the fluid",
      "B": "Change to a dry dressing and encourage stronger coughing to clear the lungs",
      "C": "Keep the patient still, cover the wound and call the surgeon",
      "D": "Apply tight abdominal binder and resume normal activity without informing the surgeon"
    },
    "answer": "C",
    "explanation": "Serosanguineous drainage at this time warns of fascial dehiscence, needing calm protection and surgical review. Probing may open the wound, encouraging forceful coughing raises the risk of evisceration, and a binder alone without review hides a surgical problem.",
    "id": 272
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "Loops of bowel protrude through an abdominal incision. Which action is correct before transfer to the operating room?",
    "options": {
      "A": "Push the bowel back inside gently and tape the edges with adhesive strips",
      "B": "Cover with sterile saline-soaked dressings, keep supine with knees bent and call surgery",
      "C": "Cover the wound with dry gauze and apply a firm binder.",
      "D": "Cover with povidone-soaked gauze and reduce the loops under sedation."
    },
    "answer": "B",
    "explanation": "Moist sterile cover, relaxed abdominal position and urgent surgery protect the bowel. Forcing loops back risks injury and contamination, exposure with sitting up dries and strains the bowel, and feeding before an operation raises aspiration risk.",
    "id": 273
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "A man on day 5 after pancreaticoduodenectomy has a small amount of fresh blood in a drain, then hemodynamic stability. What should happen?",
    "options": {
      "A": "Record the finding and repeat a hemoglobin measurement the following morning",
      "B": "Flush the drain with saline to clear the clot and resume routine care",
      "C": "Remove the drain at the bedside to avoid further irritation of nearby vessels",
      "D": "Treat as a sentinel bleed with urgent surgeon review and CT angiography"
    },
    "answer": "D",
    "explanation": "A small bleed after pancreatic surgery can precede catastrophic hemorrhage from an eroded vessel. Waiting until morning is dangerous, flushing does nothing for the source, and removing the drain loses the warning signal and may hide bleeding.",
    "id": 274
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "A chest tube in a thoracotomy patient begins continuous bubbling in the water seal. The patient is stable. What is first?",
    "options": {
      "A": "Clamp the tube near the chest wall to stop the bubbling and observe",
      "B": "Raise the collection system above the level of the chest to equalize pressure",
      "C": "Check the tubing connections and insertion site for an air entry point",
      "D": "Pull the tube back several centimeters and apply a new dressing over it"
    },
    "answer": "C",
    "explanation": "New continuous bubbling means air is entering, so system leaks are excluded first and then lung leak considered. Clamping a leaking tube can cause tension pneumothorax, raising the system permits backflow, and withdrawing the tube risks worsening the leak.",
    "id": 275
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "A patient's external ventricular drain stops draining while intracranial pressure climbs to 28 mm Hg. What should the nurse check first?",
    "options": {
      "A": "Stopcock position and tubing for kinks, then call neurosurgery if obstruction persists",
      "B": "Irrigate the catheter forcefully with 20 mL of saline to clear a possible clot",
      "C": "Lower the drip chamber to the floor so that flow resumes through gravity",
      "D": "Remove the drain and apply a dressing because it has stopped working properly"
    },
    "answer": "A",
    "explanation": "Simple mechanical causes are checked and neurosurgery involved promptly. Forceful irrigation risks infection and injury, lowering the chamber far below the reference causes dangerous overdrainage, and removing a ventricular catheter is a neurosurgical decision.",
    "id": 276
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "During removal of an internal jugular line, a patient becomes suddenly breathless and hypotensive. What is the best immediate action?",
    "options": {
      "A": "Sit the patient upright, give nebulized albuterol and request a chest film",
      "B": "Give a large fluid bolus and remove the arterial catheter to repeat a reading",
      "C": "Reinsert a new line at the same site using a guidewire immediately",
      "D": "Occlude the site, place left lateral head down and give 100 percent oxygen"
    },
    "answer": "D",
    "explanation": "This suggests venous air embolism, so stop further entry, position to trap air and oxygenate. Upright positioning increases air entry, fluids and arterial line removal miss the cause, and reinserting a line in an unstable patient wastes time.",
    "id": 277
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "A woman with an epidural on enoxaparin develops new bilateral leg weakness and back pain at 0300. What is the priority?",
    "options": {
      "A": "Reduce the infusion rate slightly and reassess leg strength after morning rounds",
      "B": "Stop the infusion, get urgent MRI and call anesthesia and neurosurgery",
      "C": "Give another enoxaparin dose, then pull the catheter to limit further bleeding",
      "D": "Hold the next enoxaparin dose and recheck strength in 4 hours."
    },
    "answer": "B",
    "explanation": "New weakness with an epidural and anticoagulant is spinal hematoma until proven otherwise and needs imaging and decompression quickly. Watching until morning risks permanent injury, another dose and pulling the catheter worsen bleeding, and therapy delays diagnosis.",
    "id": 278
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "A patient with a urinary catheter has cloudy urine and bacteria on culture but no fever or symptoms. What is appropriate?",
    "options": {
      "A": "Start a 7 day course of broad antimicrobials to prevent bloodstream infection",
      "B": "Do not treat; remove the catheter as soon as its indication ends",
      "C": "Irrigate the bladder daily with antiseptic solution and repeat cultures each day",
      "D": "Replace the catheter every 24 hours and continue antimicrobials until sterile urine appears"
    },
    "answer": "B",
    "explanation": "Asymptomatic bacteriuria in a catheterized patient usually needs no antimicrobials, and removal is the best prevention. A broad course drives resistance, bladder irrigation is not recommended, and frequent replacement with antimicrobials adds harm without benefit.",
    "id": 279
  },
  {
    "domain": "infection_gi",
    "chapter": 28,
    "question": "Four hours after epicardial pacing wires are removed, a patient develops low blood pressure and rising venous pressure. What is the most likely cause?",
    "options": {
      "A": "Sepsis from the wire tracks, treated with antimicrobials alone over the next days",
      "B": "Hypovolemia from urine output, treated with repeated large crystalloid boluses",
      "C": "Cardiac tamponade from bleeding, assessed by urgent ultrasound and surgical call",
      "D": "Opioid effect on blood pressure, treated by stopping analgesia and observing"
    },
    "answer": "C",
    "explanation": "Hypotension with rising venous pressure after wire removal is tamponade until excluded. Sepsis does not arise within hours in this pattern, hypovolemia would lower venous pressure, and opioid effects do not raise filling pressure or justify delay.",
    "id": 280
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "Two hours after coronary bypass, chest tube output is 250 mL per hour for 3 hours, temperature 35.2 C and fibrinogen 120 mg per dL. What is best?",
    "options": {
      "A": "Give a large saline bolus to restore pressure and recheck the drains at shift change",
      "B": "Clamp the chest tubes to tamponade the bleeding until the clotting tests return",
      "C": "Start therapeutic heparin to prevent graft thrombosis while monitoring the drain output",
      "D": "Warm, correct calcium, replace fibrinogen and call the surgeon"
    },
    "answer": "D",
    "explanation": "Persistent high output with cold temperature and low fibrinogen needs correction and surgical review together. Saline dilutes clotting factors and delays action, clamping drains causes tamponade, and heparin worsens active bleeding.",
    "id": 281
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "A patient 5 hours after valve surgery has a busy chest tube that suddenly stops, followed by rising central pressure and hypotension. What is the likely cause?",
    "options": {
      "A": "Cardiac tamponade from retained clot, needing urgent echocardiography and surgical reopening",
      "B": "Successful hemostasis, so the vasopressor should be weaned over the next hour",
      "C": "Vasoplegia from rewarming, treated with methylene blue and no further evaluation",
      "D": "Hypovolemia from diuresis, treated with repeated boluses until filling pressure rises further"
    },
    "answer": "A",
    "explanation": "A sudden stop with rising filling pressure and falling pressure points to clot and tamponade. Assuming hemostasis ignores deterioration, vasoplegia gives low filling pressures and warm limbs, and hypovolemia would not raise central pressure.",
    "id": 282
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "A postoperative cardiac patient on the unit, 8 hours after surgery, goes into ventricular fibrillation with a defibrillator beside the bed. What comes first?",
    "options": {
      "A": "Start compressions for 2 minutes and then deliver one shock after rhythm check",
      "B": "Give 1 mg of epinephrine intravenously and wait for the response before shocking",
      "C": "Deliver up to 3 stacked shocks in quick succession before chest compressions",
      "D": "Open the chest immediately without any attempt at defibrillation or pacing"
    },
    "answer": "C",
    "explanation": "With a defibrillator within a minute, the cardiac surgical protocol allows 3 rapid shocks first. Compressions first delay a highly effective shock, full-dose epinephrine risks disrupting repairs, and opening without shocking skips a fast reversible option.",
    "id": 283
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "After bypass, a patient has MAP 52 mm Hg, cardiac index 3.1, warm limbs and low central pressure despite fluid. Which drug is best?",
    "options": {
      "A": "Dobutamine at a high dose to increase contractility and raise the heart rate further",
      "B": "Norepinephrine infusion, adding vasopressin if the dose requirement continues to rise",
      "C": "Nitroglycerin infusion to reduce preload and improve the coronary blood supply",
      "D": "Milrinone bolus and infusion to lower pulmonary resistance and aid ventricular function"
    },
    "answer": "B",
    "explanation": "A high index with low pressure is vasoplegia, treated with vasoconstrictors. Dobutamine and milrinone lower resistance and can worsen hypotension, and nitroglycerin reduces preload in a patient who already has low filling.",
    "id": 284
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "A man after mitral repair has low pressure, new murmur and outflow obstruction from the mitral leaflet on echocardiography. What should be done?",
    "options": {
      "A": "Increase epinephrine sharply to raise contractility and overcome the obstruction",
      "B": "Add milrinone and diurese to reduce volume and unload the small ventricle",
      "C": "Begin rapid atrial pacing at 120 to shorten diastole and improve output",
      "D": "Stop inotropes, give volume, slow the heart and raise afterload"
    },
    "answer": "D",
    "explanation": "Obstruction worsens with inotropy, low volume, tachycardia and vasodilation, so reversing each of these is correct. Raising epinephrine, adding milrinone with diuresis or pacing rapidly all increase the obstruction and lower output further.",
    "id": 285
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "A patient 3 days after bypass develops atrial fibrillation at 140 with MAP 58 mm Hg and new confusion. What is best?",
    "options": {
      "A": "Perform synchronized cardioversion with sedation and check potassium and magnesium",
      "B": "Start oral metoprolol and reassess the heart rate after 6 hours",
      "C": "Give adenosine 6 mg rapidly and repeat if the rhythm does not change",
      "D": "Begin full-dose anticoagulation and wait for the rhythm to convert spontaneously"
    },
    "answer": "A",
    "explanation": "Instability with atrial fibrillation calls for synchronized cardioversion alongside electrolyte correction. Oral rate control is too slow, adenosine does not terminate atrial fibrillation, and anticoagulation alone leaves the hypoperfusion untreated.",
    "id": 286
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "A patient 7 days after valve surgery on heparin has platelets fallen from 190 to 70 and a new leg clot. What should happen?",
    "options": {
      "A": "Continue heparin and add aspirin, since the clot shows anticoagulation is inadequate",
      "B": "Give a platelet transfusion to restore the count before any anticoagulation decision",
      "C": "Stop every form of heparin, start a non-heparin anticoagulant and send antibody testing",
      "D": "Switch to enoxaparin at treatment dose and recheck the platelet count tomorrow"
    },
    "answer": "C",
    "explanation": "The timing and fall with thrombosis strongly suggest heparin-induced thrombocytopenia, so all heparin stops and an alternative starts. Adding aspirin or continuing heparin is dangerous, platelet transfusion can fuel clotting, and enoxaparin cross-reacts.",
    "id": 287
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "A patient with a dilated, poorly moving right ventricle after surgery has central pressure 18 mm Hg and low output. Which plan is best?",
    "options": {
      "A": "Give repeated 500 mL boluses to push more volume through the weak ventricle",
      "B": "Avoid hypoxemia and acidosis, use inotropes, consider inhaled nitric oxide and diurese",
      "C": "Raise PEEP to 18 cm water to recruit lung and improve right ventricular filling",
      "D": "Start a high-dose nitroprusside infusion to reduce systemic afterload and increase output"
    },
    "answer": "B",
    "explanation": "Right heart failure is treated by lowering pulmonary resistance, supporting contractility and reducing congestion. Further boluses worsen dilation, high PEEP raises right ventricular afterload, and systemic vasodilation drops coronary perfusion pressure.",
    "id": 288
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "A pacemaker-dependent patient suddenly has no paced beats and pressure falls. What is the first action?",
    "options": {
      "A": "Order a 12-lead ECG and wait for cardiology to review the rhythm strip",
      "B": "Check connections and battery, raise output and apply external pacing pads",
      "C": "Remove the epicardial wires and place a new transvenous lead at the bedside",
      "D": "Give amiodarone 150 mg intravenously to restore the native conduction system"
    },
    "answer": "B",
    "explanation": "Loss of capture in a dependent patient needs immediate troubleshooting and backup pacing. Waiting for review wastes seconds, removing wires eliminates the most available pacing route, and amiodarone does not restore conduction and may slow it.",
    "id": 289
  },
  {
    "domain": "surgical_populations",
    "chapter": 29,
    "question": "A stable, warm patient, 4 hours after bypass, is awake and breathing with minimal drainage and good gases. What is appropriate?",
    "options": {
      "A": "Keep sedated and ventilated overnight because early extubation is unsafe after bypass",
      "B": "Keep her ventilated until the chest tubes are removed.",
      "C": "Keep her ventilated for 12 hours and then start a breathing trial.",
      "D": "Perform a spontaneous breathing trial now and extubate if the usual criteria are met"
    },
    "answer": "D",
    "explanation": "Stable, warm, awake patients without bleeding are candidates for early extubation after a trial. Routine overnight ventilation adds pneumonia and delirium risk, heavy opioids delay waking, and tracheostomy has no role on day one.",
    "id": 290
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "Eight hours after pneumonectomy, the surgeon's order states no suction, but a nurse connects the drain to wall suction. Blood pressure falls. What is correct?",
    "options": {
      "A": "Increase the suction level to improve drainage of the pneumonectomy space",
      "B": "Give a 1 liter saline bolus and continue the current suction setting",
      "C": "Turn the patient onto the operated side and order a radiograph tomorrow",
      "D": "Disconnect suction now, assess for mediastinal shift and call the thoracic surgeon"
    },
    "answer": "D",
    "explanation": "Suction after pneumonectomy can pull the mediastinum and obstruct venous return, so it must be removed and the surgeon called. Stronger suction worsens shift, a large bolus ignores the cause and floods the single lung, and a delayed film leaves an emergency untreated.",
    "id": 291
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "A patient 10 days after pneumonectomy has fever, coughs up pink watery fluid and the space fluid level has fallen. What is the first action?",
    "options": {
      "A": "Lay the patient operated side down and call the surgeon",
      "B": "Lay the patient with the operated side up to drain fluid from the space",
      "C": "Start high-flow oxygen and nebulized saline, then reassess in the morning",
      "D": "Give diuretics for pulmonary edema and encourage forceful coughing every hour"
    },
    "answer": "A",
    "explanation": "This suggests bronchopleural fistula, so protecting the remaining lung by operated side down and urgent surgical care is essential. Operated side up floods the good lung, delaying care is dangerous, and diuretics do not treat a stump breakdown.",
    "id": 292
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "After thoracoabdominal repair, a man develops new weakness in both legs with MAP 68 mm Hg. Lumbar drain is in place. What is best?",
    "options": {
      "A": "Obtain urgent MRI of the thoracic spine before any change in blood pressure or drain settings",
      "B": "Start corticosteroids at high dose and observe the legs every 4 hours",
      "C": "Raise MAP with vasopressor, adjust drainage to the target and call the surgeon",
      "D": "Open the drain fully to remove as much fluid as possible in one hour"
    },
    "answer": "C",
    "explanation": "Cord ischemia is treated at once with higher perfusion pressure and controlled CSF drainage. Waiting for imaging loses time, steroids have no established role, and uncontrolled drainage risks intracranial hemorrhage.",
    "id": 293
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "Six hours after carotid endarterectomy, a woman has neck swelling, hoarseness and restlessness with saturation 94 percent. What comes first?",
    "options": {
      "A": "Obtain a CT angiogram of the neck before any airway or surgical action",
      "B": "Call anesthesia and the surgeon immediately and prepare to open the wound",
      "C": "Give intravenous labetalol and recheck the swelling in one hour",
      "D": "Apply a firm circumferential dressing around the neck to stop the bleeding"
    },
    "answer": "B",
    "explanation": "Expanding neck hematoma threatens the airway and needs immediate expert help and possible wound opening. Imaging and delayed review risk losing the airway, blood pressure drugs alone do not decompress it, and a tight neck wrap compresses the airway further.",
    "id": 294
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "On day 2 after open aneurysm repair, a man has bloody diarrhea, distension and rising lactate. What is the best test?",
    "options": {
      "A": "Bedside flexible sigmoidoscopy to assess for left colon ischemia",
      "B": "Send stool testing for Clostridioides difficile and start empiric oral vancomycin.",
      "C": "Plain abdominal radiograph and repeat lactate the following morning",
      "D": "Elective colonoscopy after full bowel preparation in 1 week"
    },
    "answer": "A",
    "explanation": "Early bloody stool after aortic surgery indicates colon ischemia, best assessed promptly at the bedside. Parasite testing is irrelevant, plain films with delay miss necrosis, and a prepared colonoscopy in a week is far too late.",
    "id": 295
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "A patient 5 days after esophagectomy has new atrial fibrillation, fever and pleural fluid. What should the team suspect and do?",
    "options": {
      "A": "Treat isolated atrial fibrillation with a beta blocker and repeat ECG tomorrow",
      "B": "Give a fluid bolus for dehydration and resume oral feeding to stimulate the gut",
      "C": "Suspect anastomotic leak, call the surgeon and arrange contrast CT",
      "D": "Place a new nasogastric tube blindly to decompress and then feed through it"
    },
    "answer": "C",
    "explanation": "Arrhythmia, fever and effusion in this window suggest leak, requiring surgical review and imaging. Treating only the rhythm misses the source, fluids with oral intake risk contamination, and blind tube passage can perforate the fresh anastomosis.",
    "id": 296
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "After left lobectomy, continuous bubbling in the drain appears on day 2 with subcutaneous air spreading to the neck. What first?",
    "options": {
      "A": "Clamp the chest drain near the patient to stop the further leak of air into the soft tissue",
      "B": "Check the tube for kinks and connections, assess breathing and call the surgeon",
      "C": "Increase wall suction to high and repeat the radiograph in the morning.",
      "D": "Increase PEEP on noninvasive ventilation to force the lung open quickly"
    },
    "answer": "B",
    "explanation": "Spreading air with a leak needs checks of the system and airway and surgical input. Clamping risks tension pneumothorax, removing the drain leaves air trapped, and higher positive pressure drives more air through the leak.",
    "id": 297
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "A patient has severe calf pain on passive stretch 8 hours after revascularization. Diastolic pressure is 60 and compartment pressure 42 mm Hg. What is next?",
    "options": {
      "A": "Elevate the leg high and give more opioid analgesia with recheck in morning",
      "B": "Apply a tight compression wrap to limit swelling and start prophylactic heparin",
      "C": "Obtain a venous ultrasound and delay any decision until the results return",
      "D": "Call the surgeon for urgent fasciotomy and watch potassium"
    },
    "answer": "D",
    "explanation": "A difference of 18 mm Hg between diastolic and compartment pressure indicates compartment syndrome requiring fasciotomy. Elevation and opioids delay, compression raises pressure, and waiting for venous ultrasound misses the muscle-saving window.",
    "id": 298
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "Four days after carotid surgery, a man has severe one-sided headache and a seizure with blood pressure 188/102. What is the priority?",
    "options": {
      "A": "Treat it as tension headache with oral analgesia and keep routine four-hourly blood pressure checks",
      "B": "Give a large fluid bolus and vasopressor to improve flow to the brain",
      "C": "Lower pressure intravenously, treat the seizure and image the brain urgently",
      "D": "Start thrombolysis immediately without imaging because this is a likely stroke"
    },
    "answer": "C",
    "explanation": "This suggests hyperperfusion syndrome, treated with rapid pressure control, seizure therapy and imaging for hemorrhage. Analgesia alone misses danger, raising pressure worsens injury, and thrombolysis without imaging could be fatal.",
    "id": 299
  },
  {
    "domain": "surgical_populations",
    "chapter": 30,
    "question": "After right lower lobectomy, an obese 65-year-old has urine output 20 mL per hour, warm limbs, lactate 1.1 and saturation 93 percent. What is appropriate?",
    "options": {
      "A": "Give repeated 500 mL boluses until urine exceeds 0.5 mL per kg per hour.",
      "B": "Review perfusion, epidural effect and nephrotoxic drugs, and avoid routine large fluid boluses",
      "C": "Start high-dose furosemide infusion immediately to force the urine output up",
      "D": "Start a low-dose dopamine infusion to improve renal blood flow."
    },
    "answer": "B",
    "explanation": "With good perfusion and lactate, modest oliguria after lung resection is assessed rather than flushed with fluid. Large volumes injure the lung, a diuretic push may worsen hypovolemia, and dialysis has no indication.",
    "id": 300
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 68-year-old man is 4 hours after meningioma resection; he becomes drowsy with a new right arm drift and heart rate 52. Best next step?",
    "options": {
      "A": "Give intravenous labetalol to bring systolic pressure under 120 and recheck in 30 minutes.",
      "B": "Call the neurosurgeon, protect the airway and obtain an immediate noncontrast head CT.",
      "C": "Give naloxone and observe for an hour because residual anesthetic commonly causes drowsiness.",
      "D": "Start levetiracetam and arrange an electroencephalogram before considering any imaging of the brain."
    },
    "answer": "B",
    "explanation": "A new focal deficit with drowsiness and bradycardia after craniotomy points to hematoma with rising intracranial pressure, so imaging and surgical review come first. Labetalol may lower perfusion and worsen bradycardia. Residual anesthetic causes symmetrical depression that improves, not a new one-sided drift.",
    "id": 301
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 45-year-old woman, 18 hours after transsphenoidal surgery, passes 400 mL of urine hourly for 3 hours; sodium is 148 mmol/L, specific gravity 1.002. Best action?",
    "options": {
      "A": "Restrict oral fluid to 1 liter daily and recheck the serum sodium the next morning.",
      "B": "Start scheduled desmopressin every 8 hours for the next week regardless of further urine output.",
      "C": "Give a 1 liter bolus of 3 percent saline to replace urinary losses and protect the brain.",
      "D": "Allow drinking to thirst, give one dose of desmopressin and recheck sodium and output closely."
    },
    "answer": "D",
    "explanation": "Dilute polyuria with rising sodium after pituitary surgery is diabetes insipidus, treated with free water and a single desmopressin dose followed by reassessment. Fluid restriction would raise sodium further. Scheduled desmopressin ignores the possible later phase of inappropriate hormone release and risks severe hyponatremia. A large volume of 3 percent saline would add sodium to a patient who is already hypernatremic.",
    "id": 302
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 57-year-old woman, day 7 after subarachnoid hemorrhage and aneurysm clipping, develops new left arm weakness; CT shows no bleed or hydrocephalus. Best treatment?",
    "options": {
      "A": "Raise blood pressure stepwise with norepinephrine, keep euvolemia and obtain urgent vascular imaging.",
      "B": "Give nimodipine intravenously as a slow infusion to reverse the narrowing of cerebral vessels.",
      "C": "Restrict fluids and give furosemide to reduce brain water until the neurological examination recovers.",
      "D": "Lower systolic pressure below 120 mm Hg to protect the clipped aneurysm from rupture."
    },
    "answer": "A",
    "explanation": "The timing and new deficit indicate delayed cerebral ischemia, treated by induced hypertension with euvolemia and assessment for endovascular therapy. Nimodipine is an enteral drug, and intravenous injection can cause fatal hypotension. Fluid restriction and diuresis reduce cerebral blood flow and worsen ischemia. Lowering pressure after clipping starves ischemic brain.",
    "id": 303
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A patient with an external ventricular drain has the head of the bed raised from 0 to 45 degrees without any drain adjustment. What happens?",
    "options": {
      "A": "The drip chamber sits higher relative to the head, so drainage increases rapidly and dangerously.",
      "B": "The pressure readings stay accurate because the transducer position does not influence the displayed number.",
      "C": "The head rises relative to the chamber, so overdrainage can occur until the drain is releveled.",
      "D": "The catheter tip migrates out of the ventricle, so the drain must be removed and replaced."
    },
    "answer": "C",
    "explanation": "Raising the head moves the external auditory meatus above the old zero point, leaving the chamber relatively low and allowing excess drainage with risk of subdural bleeding. A relatively higher chamber reverses the geometry. Readings depend on transducer height, and bed angle does not move a secured catheter.",
    "id": 304
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 62-year-old man, 6 hours after anterior cervical fusion at three levels, is restless, swallowing with difficulty and has a swelling neck. Best immediate action?",
    "options": {
      "A": "Order a CT of the neck with contrast and give dexamethasone while awaiting the radiology report.",
      "B": "Give nebulized racemic epinephrine, apply nasal high flow oxygen and reassess after an hour.",
      "C": "Sedate with midazolam to relieve anxiety and request a speech therapy swallow evaluation in the morning.",
      "D": "Call surgeon and expert airway operator now, sit him up and prepare to open the wound."
    },
    "answer": "D",
    "explanation": "An expanding neck hematoma can close the airway quickly, so the right response is to summon surgical and airway help and prepare for decompression and difficult intubation. Sending him to CT moves an unstable airway away from help. Nebulized epinephrine does not evacuate a clot. Sedation removes airway tone.",
    "id": 305
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 70-year-old woman, 5 hours after a T8 to pelvis fusion, has new bilateral leg weakness and saddle numbness; drain output has stopped. Best next step?",
    "options": {
      "A": "Increase the patient-controlled opioid dose because pain is probably limiting her effort during the examination.",
      "B": "Call the surgeon immediately for emergency imaging or return to the operating room for decompression.",
      "C": "Strip the drain, repeat the examination in 4 hours and document the findings in the chart.",
      "D": "Start high-dose methylprednisolone and arrange a routine magnetic resonance scan for the following morning."
    },
    "answer": "B",
    "explanation": "New weakness with saddle numbness suggests compressive epidural hematoma, and recovery depends on rapid decompression. More opioid does not explain bilateral weakness and hides progression. Stripping and waiting loses time. Steroids and next-day imaging leave the cord compressed.",
    "id": 306
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 34-year-old man, 12 hours after cerebellar tumor resection, has worsening headache, repeated vomiting and an irregular breathing pattern. What is the most likely threat?",
    "options": {
      "A": "Postoperative ileus from opioid use, best treated with a nasogastric tube and prokinetic drugs.",
      "B": "Anesthetic-related nausea, best treated with scheduled ondansetron and a quieter room overnight.",
      "C": "Posterior fossa swelling or hemorrhage compressing the brainstem and obstructing cerebrospinal fluid flow.",
      "D": "Migraine triggered by dural irritation, best treated with a triptan and intravenous fluid."
    },
    "answer": "C",
    "explanation": "Headache, vomiting and irregular breathing after cerebellar surgery signal brainstem compression or acute hydrocephalus, which needs airway protection, imaging and surgery. Ileus spares breathing. Simple anesthetic nausea does not cause irregular breathing or progressive headache. Triptans do nothing for mass effect.",
    "id": 307
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 50-year-old man remains unresponsive 40 minutes after a generalized convulsion following craniotomy; glucose, sodium and head CT are unremarkable. Best next test?",
    "options": {
      "A": "Continuous electroencephalography to look for nonconvulsive status epilepticus and guide further treatment.",
      "B": "Lumbar puncture at once to exclude meningitis before any further antiseizure medication is considered.",
      "C": "Transcranial Doppler to exclude vasospasm as the explanation for the persistently reduced level of consciousness.",
      "D": "Serum ammonia and liver panel to search for a metabolic cause of the prolonged coma."
    },
    "answer": "A",
    "explanation": "Persistent unresponsiveness after a convulsion can be ongoing electrical seizure that only EEG detects. Lumbar puncture early after craniotomy carries risk and is not the first test without signs of infection. Vasospasm follows hemorrhage. Ammonia misses the likely cause.",
    "id": 308
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 66-year-old man with acromegaly and sleep apnea desaturates to 88 percent 2 hours after transsphenoidal resection. He is arousable. Best approach?",
    "options": {
      "A": "Apply his home continuous positive airway pressure mask at usual settings and dim the lights.",
      "B": "Pass a nasopharyngeal airway through each nostril to hold the soft palate open overnight.",
      "C": "Position him upright, give oxygen by face mask and discuss positive pressure with the surgeon.",
      "D": "Insert a nasogastric tube to decompress the stomach and lower the risk of aspiration."
    },
    "answer": "C",
    "explanation": "Positioning and mask oxygen treat hypoxemia while protecting the surgical repair, and any positive pressure needs surgical agreement, with intubation if that fails. CPAP can force air into the skull, and nasal tubes cross the fresh operative field.",
    "id": 309
  },
  {
    "domain": "surgical_populations",
    "chapter": 31,
    "question": "A 55-year-old man with a T4 spinal cord injury, 3 hours after fixation, has MAP 58 and heart rate 48; hemoglobin is stable. Best treatment?",
    "options": {
      "A": "Start norepinephrine to reach the ordered mean arterial pressure target and monitor the heart rate.",
      "B": "Give repeated 1 liter crystalloid boluses until the mean arterial pressure rises above 90 mm Hg.",
      "C": "Start phenylephrine alone and increase it aggressively regardless of any further fall in heart rate.",
      "D": "Accept the pressure because spinal cord patients adapt and recheck the value in 4 hours."
    },
    "answer": "A",
    "explanation": "Hypotension with bradycardia after high thoracic injury is neurogenic shock, and norepinephrine restores vascular tone while supporting heart rate to protect the cord. Large boluses cause edema without restoring tone. Phenylephrine is a pure vasoconstrictor that can deepen reflex bradycardia. A MAP of 58 risks cord ischemia.",
    "id": 310
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "On day 2 after liver transplant, a 58-year-old woman's aminotransferases rebound threefold and lactate rises to 4.5 mmol/L. Best next step?",
    "options": {
      "A": "Obtain urgent Doppler ultrasound of the graft vessels and notify the transplant surgeon.",
      "B": "Give fresh frozen plasma until the international normalized ratio returns to the normal range.",
      "C": "Start high-dose methylprednisolone for presumed acute cellular rejection and repeat tests tomorrow.",
      "D": "Reduce the tacrolimus dose and repeat the liver panel together with a trough level in 12 hours."
    },
    "answer": "A",
    "explanation": "An abrupt rebound with rising lactate suggests hepatic artery or portal thrombosis, which is time critical and assessed first by Doppler. Plasma hides the best marker of graft function and does not open a vessel. Rejection is unlikely this early and is treated only after vascular causes are excluded. Waiting 12 hours for drug levels risks losing the graft.",
    "id": 311
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "Six hours after living donor kidney transplant, urine output falls from 400 to 10 mL per hour; blood pressure is normal. What comes first?",
    "options": {
      "A": "Give 80 mg of furosemide and reassess urine production during the next 2 hours.",
      "B": "Order a renal biopsy to look for early rejection of the newly transplanted organ.",
      "C": "Check the catheter for kinks or clot and irrigate, then obtain urgent Doppler ultrasound.",
      "D": "Stop tacrolimus and start continuous renal replacement therapy while monitoring the potassium level closely."
    },
    "answer": "C",
    "explanation": "A sudden drop is often a blocked catheter and, if not, may be vascular thrombosis, so both are addressed in that order. Furosemide delays diagnosis while a graft may be ischemic. Biopsy is for later unexplained dysfunction after imaging. Stopping immunosuppression and starting dialysis treats consequences without identifying a correctable cause.",
    "id": 312
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "A liver recipient on tacrolimus is started on voriconazole for suspected aspergillosis. Which plan is correct?",
    "options": {
      "A": "Increase the tacrolimus dose by half because azole drugs speed its metabolism through liver enzymes.",
      "B": "Reduce tacrolimus substantially and check trough levels daily with the transplant pharmacist.",
      "C": "Keep the current dose unchanged and check a trough level after the usual weekly interval.",
      "D": "Separate the two drugs by 12 hours so that the interaction in the liver is avoided."
    },
    "answer": "B",
    "explanation": "Voriconazole strongly inhibits the enzyme that clears tacrolimus, so levels rise and pre-emptive reduction with frequent monitoring is needed. Azoles do not speed metabolism; rifampin and phenytoin do. A weekly check would allow days of toxicity. Spacing the doses does not help, because enzyme inhibition persists throughout the day.",
    "id": 313
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "After right hepatectomy, a 64-year-old man's day 5 INR is 2.0 and bilirubin 4 mg/dL. What does this indicate?",
    "options": {
      "A": "Normal liver regeneration that needs no change in monitoring, laboratory schedule or planned ward transfer.",
      "B": "A vitamin K deficiency that will correct with one dose and allows routine ward transfer.",
      "C": "An isolated bile leak that requires only removal of the surgical drain and observation.",
      "D": "A high risk of posthepatectomy liver failure needing continued intensive care and source search."
    },
    "answer": "D",
    "explanation": "Meeting both the prothrombin and bilirubin thresholds on day 5 predicts high mortality, so the team stays in intensive care, checks vessels and looks for infection. These values are not normal regeneration. Vitamin K does not explain combined failure of synthesis and excretion. Removing a drain would worsen any bile leak and ignores the synthetic failure.",
    "id": 314
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "Ten days after a Whipple operation, a patient has 60 mL of fresh blood in the drain, then stops bleeding. Vital signs are stable. Best action?",
    "options": {
      "A": "Start a high-dose proton pump inhibitor for probable stress ulceration and recheck hemoglobin tomorrow.",
      "B": "Flush the drain with saline and observe on the surgical ward because the bleeding has ceased spontaneously.",
      "C": "Obtain urgent CT angiography and alert the surgeon and interventional radiologist about a sentinel bleed.",
      "D": "Transfuse 2 units of plasma empirically and repeat the coagulation tests after 6 hours."
    },
    "answer": "C",
    "explanation": "Late bleeding after pancreatic surgery may herald rupture of a pseudoaneurysm, so vascular imaging and embolization planning are urgent. Treating as gastric ulcer ignores blood in the surgical drain. Ward observation after flushing misses the warning before massive hemorrhage. Plasma without bleeding diagnosis or abnormal results does not treat an eroded artery.",
    "id": 315
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "Drain amylase is 4,000 units/L on day 3 after distal pancreatectomy; serum upper limit is 100. The patient is afebrile and eating. How is this classified?",
    "options": {
      "A": "A biochemical leak, because there is no clinical consequence requiring a change in care.",
      "B": "A grade C pancreatic fistula, because the drain amylase exceeds ten times the serum limit.",
      "C": "A grade B pancreatic fistula, because any amylase above three times normal defines it.",
      "D": "A bile leak, because high amylase in drain fluid indicates injury to the biliary tree."
    },
    "answer": "A",
    "explanation": "Elevated drain amylase without any change in management is a biochemical leak. The highest fistula grade requires organ failure, reoperation or death, not a particular amylase level. The intermediate grade requires a clinically relevant change in care, which is absent. Bile leak is judged by drain bilirubin, not amylase.",
    "id": 316
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "A patient 2 weeks after liver transplant has headache, visual blurring and a seizure; blood pressure is 190/105 mm Hg. Most likely cause?",
    "options": {
      "A": "Hypoglycemia from a failing graft that will resolve with a single dextrose bolus alone.",
      "B": "Bacterial meningitis that should be treated before any imaging or drug level is obtained.",
      "C": "Primary graft nonfunction with hepatic encephalopathy that requires immediate relisting of the patient for another organ.",
      "D": "Posterior reversible encephalopathy syndrome related to calcineurin inhibitor toxicity and hypertension."
    },
    "answer": "D",
    "explanation": "Headache, visual change, seizure and severe hypertension in a tacrolimus recipient are typical of PRES, managed with pressure control, drug adjustment and imaging. Hypoglycemia is checked but does not explain the pressure and visual pattern. Meningitis is less likely and imaging should not be skipped. Primary nonfunction presents in the first days, not after 2 weeks.",
    "id": 317
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "After total pancreatectomy, a patient's enteral feeds are stopped overnight for a procedure. Which insulin plan is safest?",
    "options": {
      "A": "Stop all insulin until feeds resume because the patient has no nutritional glucose intake.",
      "B": "Continue basal insulin, supply intravenous dextrose and check glucose frequently through the interruption.",
      "C": "Use sliding scale short-acting insulin alone and check glucose every 6 hours during the pause.",
      "D": "Give the full previous nutritional dose as scheduled to prevent any rebound hyperglycemia overnight."
    },
    "answer": "B",
    "explanation": "Without a pancreas the patient needs continuous basal insulin and has no glucagon to rescue low glucose, so dextrose and close checks are required. Stopping insulin invites ketoacidosis. Sliding scale alone leaves no basal supply. Giving nutritional insulin without food causes severe hypoglycemia.",
    "id": 318
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "A kidney recipient with a slowly functioning graft has potassium 6.8 mmol/L and peaked T waves. Best immediate treatment?",
    "options": {
      "A": "Sodium polystyrene sulfonate by mouth, with repeat potassium measurement the following morning after effect.",
      "B": "A furosemide infusion alone, titrated to urine output over the next several hours.",
      "C": "Intravenous calcium, then insulin with dextrose, while arranging removal by dialysis if needed.",
      "D": "A fluid bolus of 2 liters of saline to dilute potassium and encourage graft diuresis."
    },
    "answer": "C",
    "explanation": "Calcium stabilizes the heart at once, insulin with dextrose shifts potassium, and dialysis removes it if the graft cannot. Binding resins act too slowly and carry bowel risk after surgery. Loop diuretic alone is unreliable with poor function. Saline dilution does not treat cardiac toxicity and risks fluid overload and acidosis.",
    "id": 319
  },
  {
    "domain": "surgical_populations",
    "chapter": 32,
    "question": "A heart transplant recipient undergoing abdominal surgery develops a heart rate of 38 with hypotension in the ICU. Best drug?",
    "options": {
      "A": "Atropine 1 mg intravenously, repeated every 3 to 5 minutes until the rate rises.",
      "B": "Glycopyrrolate intravenously to block vagal tone on the transplanted sinus node effectively.",
      "C": "Adenosine at the standard dose to reset the conduction system and restore normal rhythm.",
      "D": "Epinephrine or isoproterenol, with transcutaneous or transvenous pacing prepared as backup."
    },
    "answer": "D",
    "explanation": "The denervated heart responds to direct-acting catecholamines and pacing. Atropine and glycopyrrolate act by blocking vagal input, which the graft lacks. Adenosine slows conduction and has an exaggerated effect in transplanted hearts, making it dangerous in bradycardia.",
    "id": 320
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "An 83-year-old woman, 3 days after colectomy, is newly drowsy and inattentive; heart rate 104, temperature 36.9 C. Best interpretation?",
    "options": {
      "A": "Hypoactive delirium that warrants a search for leak, infection, hypoxemia and drug causes.",
      "B": "Expected fatigue after major surgery that should improve if she is left to sleep undisturbed.",
      "C": "Dementia unmasked by hospitalization, which calls for an outpatient memory clinic referral after discharge.",
      "D": "Opioid tolerance that calls for a higher scheduled dose to control hidden pain."
    },
    "answer": "A",
    "explanation": "Acute inattention with tachycardia is delirium and may be the only sign of a leak or sepsis. Attributing it to normal fatigue delays diagnosis. A diagnosis of dementia cannot be made during an acute change. Tolerance does not produce new drowsiness, and more opioid would deepen it.",
    "id": 321
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "A frail 79-year-old man with chronic kidney disease has moderate pain after open hernia repair. Which regimen is most appropriate?",
    "options": {
      "A": "Scheduled ibuprofen 800 mg three times daily with morphine by patient-controlled pump as needed.",
      "B": "Scheduled acetaminophen within 3 g daily, a regional technique and small titrated hydromorphone doses.",
      "C": "Meperidine 50 mg intramuscularly every 4 hours with diphenhydramine at night to help him sleep.",
      "D": "A continuous morphine infusion with a background rate so that he does not need to ask."
    },
    "answer": "B",
    "explanation": "Multimodal therapy with acetaminophen, regional analgesia and careful opioid dosing gives relief with fewer harms. Ibuprofen threatens the kidneys and morphine metabolites accumulate. Meperidine and diphenhydramine are both high-risk for delirium in older adults. A background morphine infusion invites respiratory depression.",
    "id": 322
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "A 48-year-old man with BMI 46, 2 hours after laparoscopic sleeve gastrectomy, is sleepy with PaCO2 62 mm Hg. Best next step?",
    "options": {
      "A": "Increase nasal oxygen to 6 liters per minute and recheck the pulse oximeter in an hour.",
      "B": "Give intravenous furosemide to unload the chest wall, reduce lung water and improve his breathing mechanics.",
      "C": "Sit him up, start noninvasive ventilation and reduce opioids while confirming his airway protection.",
      "D": "Give naloxone 2 mg as a single bolus and return to routine checks once he wakes."
    },
    "answer": "C",
    "explanation": "Hypercapnic somnolence in an obese patient needs positioning, ventilatory support and less respiratory depression. More oxygen can raise carbon dioxide and hides hypoventilation on the oximeter. Diuresis does not treat acute hypoventilation. Stimulants and walking leave a sleepy, hypercapnic patient without support.",
    "id": 323
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "A woman 162 cm tall with BMI 44 needs mechanical ventilation. How should tidal volume be set?",
    "options": {
      "A": "About 8 to 10 mL per kg of actual body weight to overcome the heavy chest.",
      "B": "About 10 mL per kg of adjusted body weight to prevent atelectasis in the lung bases.",
      "C": "A fixed 600 mL, then adjusted according to the plateau pressure measured after one hour.",
      "D": "About 6 mL per kg of predicted body weight calculated from her height and sex."
    },
    "answer": "D",
    "explanation": "Lung size follows height and sex, not fat mass, so predicted body weight guides lung protective volumes. Actual and adjusted weight overestimate lung size and risk injury. A fixed 600 mL is far above her predicted volume of roughly 330 mL at 6 mL per kg.",
    "id": 324
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "A 40-year-old woman, 1 day after gastric bypass, has persistent heart rate 128 and mild shoulder pain, without fever. Priority?",
    "options": {
      "A": "Treat presumed hypovolemia with fluid and repeat the vital signs on the morning round.",
      "B": "Call the bariatric surgeon to evaluate for anastomotic leak with urgent imaging or reoperation.",
      "C": "Start a beta blocker to control the rate and arrange a routine electrocardiogram for later.",
      "D": "Give more opioid analgesia, since pain is the usual cause of tachycardia after bariatric surgery."
    },
    "answer": "B",
    "explanation": "Sustained tachycardia above 120 after bypass suggests a leak even without fever. Fluid with a delayed recheck allows sepsis to progress. A beta blocker hides the key sign. Assuming pain ignores a potentially fatal surgical complication.",
    "id": 325
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "A pregnant woman at 30 weeks, after appendectomy, becomes hypotensive while lying supine for a dressing change. First action?",
    "options": {
      "A": "Displace the uterus to the left or tilt her, then reassess blood pressure and bleeding.",
      "B": "Start a norepinephrine infusion and continue the dressing change in the same supine position.",
      "C": "Give a 2 liter crystalloid bolus before changing her position or examining the abdomen.",
      "D": "Place her head down with legs raised while keeping the trunk flat on the bed."
    },
    "answer": "A",
    "explanation": "Aortocaval compression by the gravid uterus is relieved by left displacement, which restores preload at once. Vasopressor and large boluses treat the consequence while the cause persists. Head-down supine positioning keeps the uterus on the vena cava.",
    "id": 326
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "A 32-week pregnant patient after surgery has respiratory rate 28 and PaCO2 41 mm Hg with mild distress. Interpretation?",
    "options": {
      "A": "Normal gas exchange because PaCO2 falls within the usual adult reference range.",
      "B": "Metabolic alkalosis from progesterone that needs acetazolamide to correct the bicarbonate loss.",
      "C": "Relative hypercapnia suggesting impending ventilatory failure that needs prompt evaluation and support.",
      "D": "Expected hyperventilation of pregnancy that needs reassurance and routine observation through the night."
    },
    "answer": "C",
    "explanation": "Normal pregnancy lowers PaCO2 to about 28 to 32, so 41 with tachypnea signals fatigue. Using nonpregnant ranges misses it. The picture is not metabolic alkalosis, and acetazolamide is inappropriate. Expected hyperventilation would lower carbon dioxide, not normalize it in a distressed patient.",
    "id": 327
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "Two days after cesarean, a patient has BP 172/112 mm Hg twice, 15 minutes apart, with headache. Best management?",
    "options": {
      "A": "Recheck in 4 hours because blood pressure commonly rises in the first days after a cesarean birth.",
      "B": "Treat with intravenous labetalol promptly and start magnesium sulfate for seizure prevention.",
      "C": "Start an oral thiazide diuretic and arrange follow-up with her obstetrician in one week.",
      "D": "Give ketorolac for headache and repeat the pressure after she has rested for an hour."
    },
    "answer": "B",
    "explanation": "Persistent severe hypertension with headache is severe preeclampsia requiring rapid lowering and magnesium, even postpartum. Waiting 4 hours risks stroke. A thiazide with weekly follow-up is far too slow. Ketorolac can raise pressure and delays treatment.",
    "id": 328
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "A patient on magnesium infusion for preeclampsia has absent knee reflexes, respiratory rate 9 and oliguria. Best action?",
    "options": {
      "A": "Reduce the infusion rate by half and recheck reflexes and respiratory rate at the next 4 hour assessment.",
      "B": "Give naloxone because respiratory depression in this setting is usually due to opioid analgesia.",
      "C": "Give a diuretic to increase magnesium excretion while the infusion continues at the same rate.",
      "D": "Stop magnesium, support breathing, give intravenous calcium gluconate and check the serum level."
    },
    "answer": "D",
    "explanation": "Lost reflexes, slow breathing and low urine output indicate magnesium toxicity, treated by stopping the drug and giving calcium. Halving the rate leaves toxicity in progress. Naloxone does not reverse magnesium. A diuretic with continued infusion is unsafe and unreliable with oliguria.",
    "id": 329
  },
  {
    "domain": "surgical_populations",
    "chapter": 33,
    "question": "A woman at 34 weeks has a shockable cardiac arrest in the ICU; fundus is well above the umbilicus. Best plan?",
    "options": {
      "A": "Transfer to the operating room for cesarean once a pulse has been restored by standard care.",
      "B": "Delay defibrillation until fetal monitoring is applied, to avoid harm to the fetus from current.",
      "C": "CPR with uterine displacement, defibrillate, and prepare bedside cesarean aiming for delivery by 5 minutes.",
      "D": "Perform compressions lower on the sternum with the patient turned fully onto her left side."
    },
    "answer": "C",
    "explanation": "Standard resuscitation with uterine displacement and early resuscitative delivery improves maternal circulation. Waiting for a pulse or transfer removes the benefit. Defibrillation is not delayed for monitoring. Full lateral positioning makes compressions ineffective, and hand position is not moved lower.",
    "id": 330
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "A 70-year-old woman, 3 days after colectomy, has NEWS2 of 7 with respiratory rate 26 and new confusion. Best action?",
    "options": {
      "A": "Repeat the observations in 4 hours and notify the on-call intern if unchanged.",
      "B": "Call the rapid response team and primary surgeon for immediate bedside assessment and treatment.",
      "C": "Increase the oxygen flow and give acetaminophen, then recheck the score after the next meal.",
      "D": "Order a routine head CT for the new confusion and review the other findings after it."
    },
    "answer": "B",
    "explanation": "A score of 7 or more needs an emergency response, especially with tachypnea and new confusion after bowel surgery. Waiting 4 hours is unsafe. Oxygen and antipyretic treat numbers while the cause progresses. Psychiatric referral misreads likely sepsis or hypoxemia as a behavioral problem.",
    "id": 331
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "A nurse is worried about a patient 2 days after liver resection whose early warning score is 2. What should happen?",
    "options": {
      "A": "Reassure her that the score is below the threshold and no further review is needed tonight.",
      "B": "Ask her to wait until the score reaches 5 before calling the physician again about it.",
      "C": "Record the concern in the chart and discuss it at the next morning's multidisciplinary round.",
      "D": "Assess the patient at the bedside now, because staff concern is a valid reason to escalate."
    },
    "answer": "D",
    "explanation": "Scores miss drain changes, pain and subtle behavior, so clinical concern should trigger review. Reassurance by number alone ignores the warning. Waiting for a score threshold delays rescue. Morning discussion may come after deterioration has occurred.",
    "id": 332
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "A 58-year-old man on a hydromorphone patient-controlled pump is hard to rouse, respiratory rate 7, saturation 95 percent on 4 liters. Best first action?",
    "options": {
      "A": "Stimulate him, stop the pump, support the airway and give small titrated doses of naloxone.",
      "B": "Continue observation because a saturation of 95 percent shows that ventilation remains adequate for now.",
      "C": "Order a routine arterial blood gas for morning and reduce the lockout interval on the pump.",
      "D": "Give flumazenil first because sedation in postoperative patients is commonly caused by benzodiazepine accumulation."
    },
    "answer": "A",
    "explanation": "Deep sedation with slow breathing is opioid toxicity and needs stimulation, airway support and naloxone. Saturation on oxygen can stay normal despite severe hypoventilation. Delaying a blood gas and shortening lockout would increase dosing. Flumazenil targets a drug he is not known to have received and can cause seizures.",
    "id": 333
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "Ten minutes after naloxone, a patient who received extended-release oxycodone is alert and breathing well. What is the safest plan?",
    "options": {
      "A": "Return to the usual ward observation schedule now that he is awake and talking normally.",
      "B": "Resume his full opioid dose immediately to prevent withdrawal and control the returning pain.",
      "C": "Keep continuous monitoring in a higher level of care and be ready to redose or infuse.",
      "D": "Discharge him from the rapid response list after documenting a single normal respiratory rate."
    },
    "answer": "C",
    "explanation": "Naloxone wears off before long-acting opioids, so recurrent depression is likely and needs monitoring. Routine ward checks could miss it. Resuming the full dose invites recurrence. One normal reading says little about the coming hours.",
    "id": 334
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "A 74-year-old on a beta blocker, 1 day after nephrectomy, has heart rate 84 but falling urine output, restlessness and cool hands. Best interpretation?",
    "options": {
      "A": "Heart rate is normal, so bleeding is unlikely and fluid restriction is appropriate for him.",
      "B": "Possible hemorrhage masked by beta blockade, requiring prompt assessment, blood tests and surgical review.",
      "C": "Expected effect of the remaining single kidney that requires no action until tomorrow's laboratory tests.",
      "D": "Anxiety from the unfamiliar ward, best treated with lorazepam and a quiet private room."
    },
    "answer": "B",
    "explanation": "Beta blockade blunts tachycardia, so restlessness, cool skin and oliguria may signal hypovolemia from bleeding. Excluding bleeding on heart rate alone is dangerous. One kidney does not explain cool hands and agitation. A benzodiazepine could worsen shock and hide the decline.",
    "id": 335
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "What does the term failure to rescue refer to in surgical quality work?",
    "options": {
      "A": "The frequency of major complications after an operation, carefully adjusted for each patient's severity of illness.",
      "B": "The proportion of cardiac arrests in which return of spontaneous circulation is not achieved.",
      "C": "The number of patients transferred to another hospital because a needed specialist service was unavailable locally.",
      "D": "Death among patients who developed a serious complication that might have been recognized and treated."
    },
    "answer": "D",
    "explanation": "Failure to rescue focuses on deaths after complications, which reflects recognition and response. Complication frequency is a separate measure. Resuscitation success concerns arrests only. Transfers for unavailable services describe access, not death after complications.",
    "id": 336
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "Using SBAR, which statement is the best final element of a call about a hypotensive patient after aortic surgery?",
    "options": {
      "A": "I need you at the bedside now; please tell me whether to start blood products.",
      "B": "He has a history of diabetes, hypertension, kidney disease and prior coronary stenting several years ago.",
      "C": "His blood pressure is 82 over 50 and his heart rate has climbed to 118.",
      "D": "I have been looking after him since 7 pm and he had an uneventful evening."
    },
    "answer": "A",
    "explanation": "The recommendation states the needed action and urgency. Past history is background. Current vital signs belong to the situation or assessment. The nurse's shift narrative does not request any action.",
    "id": 337
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "A ward's alarms sound hundreds of times a shift, mostly from movement artifact, and staff silence them. Best improvement?",
    "options": {
      "A": "Lower the saturation limit to 80 percent for every patient on the ward immediately.",
      "B": "Turn off audible alarms overnight so that patients can sleep without being disturbed repeatedly.",
      "C": "Set patient-specific limits and short delays, change sensors daily and assign clear alarm responders.",
      "D": "Ask each nurse to silence alarms more quickly and document each silencing afterwards."
    },
    "answer": "C",
    "explanation": "Tailored thresholds, delays, sensor care and ownership reduce false alarms while keeping protection. A blanket limit of 80 percent hides serious hypoxemia. Silencing alarms removes the safeguard. Faster silencing and more paperwork worsen fatigue.",
    "id": 338
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "Two hours after a rapid response for hypotension that improved with fluid, a patient on the ward becomes hypotensive again. Best course?",
    "options": {
      "A": "Give a second fluid bolus and ask the floor nurse to call again if needed.",
      "B": "Reassess with a senior clinician, search for bleeding or sepsis and transfer to higher care.",
      "C": "Start a peripheral vasopressor on the ward and continue observations at the usual frequency.",
      "D": "Attribute it to epidural analgesia, stop the epidural infusion and reassess him on the morning round."
    },
    "answer": "B",
    "explanation": "Recurrent hypotension after initial response means the cause is unresolved and needs senior review and higher care. Another bolus with the same plan repeats the failure. Vasopressor without monitoring is unsafe. Blaming the epidural without excluding hemorrhage risks a missed diagnosis.",
    "id": 339
  },
  {
    "domain": "recovery",
    "chapter": 34,
    "question": "A patient 2 days after abdominal surgery has new right arm weakness that began 1 hour ago. Which step comes first after checking glucose?",
    "options": {
      "A": "Wait 24 hours, since stroke treatments are not possible after any recent abdominal surgery.",
      "B": "Give aspirin immediately on the ward before any imaging of the brain is arranged.",
      "C": "Order a routine neurology consultation and a magnetic resonance scan during business hours.",
      "D": "Activate the stroke pathway, record last known well and obtain urgent head and vessel imaging."
    },
    "answer": "D",
    "explanation": "Acute focal deficit needs a stroke alert, since thrombectomy may be possible even when thrombolysis is not. Waiting a day loses the chance to treat. Aspirin before imaging could worsen a hemorrhage. Routine consultation misses the time window.",
    "id": 340
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "A man ventilated 8 days after septic perforation is awake but barely moves his limbs symmetrically; MRC sum score is 36. Diagnosis?",
    "options": {
      "A": "Intensive care unit acquired weakness, since the sum score is below 48 with symmetric weakness.",
      "B": "Normal deconditioning, since a sum score above 30 is considered acceptable after critical illness.",
      "C": "A brainstem stroke, because any weakness after surgery is vascular until proven otherwise by imaging.",
      "D": "Residual anesthetic effect, which needs no testing and resolves within a few hours of observation."
    },
    "answer": "A",
    "explanation": "Symmetric new weakness with a score under 48 meets the definition. A score of 36 is not normal. Symmetry and timing argue against brainstem stroke, though focal signs would change that. Anesthetic effect does not persist after 8 days.",
    "id": 341
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "Before mobilizing a ventilated patient, which finding should delay standing today?",
    "options": {
      "A": "A stable low dose of norepinephrine with mean arterial pressure within the ordered target.",
      "B": "New atrial fibrillation with rate 150 and falling blood pressure over the past hour.",
      "C": "A tracheal tube that has been secured and checked by the respiratory therapist this morning.",
      "D": "An inspired oxygen fraction of 0.4 with saturation 95 percent and respiratory rate 20."
    },
    "answer": "B",
    "explanation": "A new unstable arrhythmia is a clear reason to hold mobility and treat. Stable low-dose vasopressor is not an automatic barrier. A secured tube with trained staff permits mobility. Those oxygen and breathing values are within common safety limits.",
    "id": 342
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "A patient with a cuffed tracheostomy asks to speak. Which statement is correct about a speaking valve?",
    "options": {
      "A": "Place it with the cuff inflated to protect the lower airway while the patient tries talking.",
      "B": "Place it with the cuff half deflated so some air can leak and the voice stays soft.",
      "C": "Deflate the cuff fully first, confirm airflow past the tube and monitor tolerance closely.",
      "D": "Avoid any valve until the tracheostomy is removed, since speech is unsafe with a tube."
    },
    "answer": "C",
    "explanation": "A one-way valve requires a fully deflated cuff so exhaled air can exit through the upper airway. An inflated or partly inflated cuff can trap air and cause harm. Speech with a tube in place is possible in many patients after assessment.",
    "id": 343
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "A 76-year-old woman extubated after 6 days asks for water; her voice sounds wet. Best action?",
    "options": {
      "A": "Offer small sips through a straw and watch for cough before giving a full diet.",
      "B": "Thicken all of her fluids to nectar consistency and begin a normal texture meal tray this evening.",
      "C": "Place a nasogastric tube permanently and end oral intake for the rest of the admission.",
      "D": "Keep her nil by mouth, screen swallowing and refer to speech-language pathology for assessment."
    },
    "answer": "D",
    "explanation": "A wet voice after prolonged intubation suggests aspiration risk, so formal assessment comes first. Sips without screening may cause silent aspiration. Empiric thickening with a full tray skips diagnosis. A permanent tube without evaluation ignores likely recovery.",
    "id": 344
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "Which conclusion best reflects the current evidence on early mobility in ventilated adults?",
    "options": {
      "A": "Higher early exercise doses improve long term survival and should be the usual target.",
      "B": "Mobility has no proven benefit and should wait until the patient leaves the ICU.",
      "C": "Mobility should be individualized and safety screened, because harder early exercise is not automatically better.",
      "D": "Passive range of motion alone gives the same benefit as active mobilization in all patients."
    },
    "answer": "C",
    "explanation": "Trials show functional benefit in some settings and more adverse events with intensified early activity, supporting a tailored approach. A claim of universal survival benefit overstates the evidence. Waiting for ward transfer forfeits benefit. Passive movement does not equal active rehabilitation.",
    "id": 345
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "A patient 3 months after ICU for sepsis reports poor memory, nightmares and weakness. Best interpretation?",
    "options": {
      "A": "Post-intensive care syndrome, needing screening for cognition, mood, trauma and physical function with referrals.",
      "B": "Expected aging that requires no evaluation because these complaints resolve without any intervention.",
      "C": "A new primary dementia that should be diagnosed at this visit and treated with a cholinesterase inhibitor promptly.",
      "D": "Major depression alone, to be treated with an antidepressant without further testing of other domains."
    },
    "answer": "A",
    "explanation": "The triad across cognitive, psychological and physical domains fits the syndrome and calls for structured assessment. Dismissal as aging misses treatable problems. Dementia cannot be assigned from this picture without evaluation. Stopping all medicines risks harm and assumes bad faith.",
    "id": 346
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "The intensivist wants sedation that supports daytime mobility in an intubated patient without intracranial hypertension. Best choice?",
    "options": {
      "A": "A midazolam infusion adjusted to keep the patient asleep throughout the day and night.",
      "B": "Analgesia first, then light sedation with dexmedetomidine or propofol targeting RASS 0 to minus 2.",
      "C": "Continuous neuromuscular blockade so that the patient does not cough or move against the ventilator.",
      "D": "Scheduled haloperidol every 6 hours to prevent delirium before any symptoms appear in the patient."
    },
    "answer": "B",
    "explanation": "Analgesia-first light sedation with non-benzodiazepine agents allows awakening and activity. Midazolam infusion prolongs delirium and weakness. Paralysis prevents mobility and needs a specific indication. Routine antipsychotic prophylaxis does not prevent delirium.",
    "id": 347
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "During a first walk, saturation falls from 95 to 84 percent and does not recover with rest. Best next step?",
    "options": {
      "A": "Encourage him to finish the walk, since exercise will open collapsed lung bases.",
      "B": "Increase sedation on return to bed so that his oxygen demand falls overnight.",
      "C": "Record the value as expected and repeat the same walk tomorrow without any changes.",
      "D": "Stop, sit him down, support oxygenation and assess for embolism, secretions and device problems."
    },
    "answer": "D",
    "explanation": "Persistent desaturation is a stop criterion and requires evaluation. Continuing the walk endangers him. Sedation suppresses breathing and hides the problem. Recording it as expected ignores a possible embolism or mucus plug.",
    "id": 348
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "Which daily goal gives therapists and nurses the clearest target?",
    "options": {
      "A": "Walk 200 meters twice today without rest, whatever his current level of strength.",
      "B": "Encourage mobility when staff have time, depending on how he feels during each shift.",
      "C": "Sit in the chair 30 minutes at 10 am and 3 pm with one assistant.",
      "D": "Cycle in bed for 60 minutes once this week when the therapist is free."
    },
    "answer": "C",
    "explanation": "A specific, timed, measurable action can be delivered and checked. Broad strength goals guide no one. Depending on spare time usually means no activity. Referring to a protocol without content gives neither target nor review.",
    "id": 349
  },
  {
    "domain": "recovery",
    "chapter": 35,
    "question": "A patient on the ward started on quetiapine for ICU delirium is now calm and oriented. What should the team do?",
    "options": {
      "A": "Set a stop date or taper now and record who is responsible for following up.",
      "B": "Continue the drug indefinitely to prevent any recurrence of delirium after discharge home.",
      "C": "Double the dose at night to protect sleep during the remaining hospital days.",
      "D": "Leave the decision to the family, since medicines started in the ICU are beyond ward scope."
    },
    "answer": "A",
    "explanation": "Antipsychotics for delirium should be time limited with clear ownership of discontinuation. Indefinite use causes harm. Raising the dose in a calm patient increases risk. Families inform decisions but the prescriber is responsible.",
    "id": 350
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "A 79-year-old woman with a DNR order needs emergency laparotomy for perforation. Best approach before surgery?",
    "options": {
      "A": "Suspend the DNR order automatically because anesthesia requires intubation and vasopressor support.",
      "B": "Refuse the operation, because a patient with an active DNR order cannot safely undergo general anesthesia.",
      "C": "Discuss which interventions she accepts during surgery, document the plan and when the order resumes.",
      "D": "Keep every limit in place without discussion, since changing orders before surgery is not permitted."
    },
    "answer": "C",
    "explanation": "Required reconsideration respects autonomy while allowing safe anesthesia. Automatic suspension ignores her wishes. A DNR order does not bar surgery. Keeping limits without any discussion leaves anesthetic management unclear and may not reflect what she wants.",
    "id": 351
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "An intubated man with multiorgan failure after aortic repair has no advance directive. His son asks what to do. Best opening?",
    "options": {
      "A": "Ask what your father would say matters most if he could join this conversation.",
      "B": "Explain that the son now holds full authority and should decide by tomorrow morning.",
      "C": "Give a detailed account of each laboratory value before asking for his decision about treatment.",
      "D": "Reassure him that everything possible will continue until the kidneys and lungs recover."
    },
    "answer": "A",
    "explanation": "Substituted judgment asks what the patient would want and eases the surrogate's burden. Imposing a deadline and sole authority may be legally wrong and harmful. Long laboratory reports bury the message. A blanket promise is not honest and sets false expectations.",
    "id": 352
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "A team is unsure whether a frail 84-year-old will recover after a complicated bowel operation. Family wants to continue. Best plan?",
    "options": {
      "A": "Continue all treatments indefinitely until the family states that they want to stop.",
      "B": "Withdraw life support now because age alone predicts a poor outcome after complications.",
      "C": "Transfer the patient to another hospital so that a different team can make the decision.",
      "D": "Agree a time-limited trial with defined markers of improvement and a date to reassess."
    },
    "answer": "D",
    "explanation": "A time-limited trial gives the treatment a fair chance with clear review criteria. Indefinite continuation avoids honest reassessment. Age alone does not decide outcome or justify unilateral withdrawal. Transfer to avoid a conversation delays care.",
    "id": 353
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "A ventilated patient whose family chose comfort care still has rocuronium effect. What must happen before the ventilator is withdrawn?",
    "options": {
      "A": "Give a large morphine bolus before the change so that he cannot feel any distress during ventilator withdrawal.",
      "B": "Confirm neuromuscular blockade has worn off or is reversed, and treat symptoms by observed signs.",
      "C": "Extubate once a train of four shows one twitch and give opioid only after distress appears.",
      "D": "Continue the paralytic through death so that the process appears peaceful to those present."
    },
    "answer": "B",
    "explanation": "Paralysis masks suffering, so it must be absent before withdrawal and symptoms titrated. A large bolus without assessment is not proportionate care. Using paralysis to hide breathing or continuing it through death is ethically unacceptable.",
    "id": 354
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "A patient with severe brain injury is being evaluated for death by neurologic criteria. Temperature is 33 C and propofol runs. Next step?",
    "options": {
      "A": "Correct temperature, stop sedatives, allow clearance and confirm other confounders are excluded first.",
      "B": "Proceed with the apnea test now, since brainstem reflexes are absent on one brief examination.",
      "C": "Declare death based on the head CT showing herniation without any clinical examination.",
      "D": "Ask the family whether they accept brain death before deciding whether to perform testing."
    },
    "answer": "A",
    "explanation": "Hypothermia and sedatives confound the examination and must be corrected first. Apnea testing with confounders is invalid. Imaging supports a cause but does not replace examination. Family acceptance does not determine whether testing is valid.",
    "id": 355
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "Planned withdrawal of support is discussed for a ventilated patient. When should the organ procurement organization be contacted?",
    "options": {
      "A": "After the ventilator is withdrawn and circulatory death has been declared at the bedside.",
      "B": "Once the family raises donation on their own, so that no relative feels pressured by the question.",
      "C": "In a timely way before withdrawal, following hospital referral triggers, with trained requesters approaching.",
      "D": "Only if the attending physician judges the organs to be in excellent condition on laboratory review."
    },
    "answer": "C",
    "explanation": "Early referral protects the family's option and meets federal referral rules. Calling after death may lose the opportunity. Waiting for families to raise it denies them the choice. Clinicians do not screen suitability themselves; the organization does.",
    "id": 356
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "A patient on day 3 after bowel resection has a rising heart rate since noon, and a bed is needed at 4 pm. Best action?",
    "options": {
      "A": "Transfer to the ward with a note asking the night nurse to watch the heart rate closely.",
      "B": "Keep him in the ICU, investigate the trend and contact the surgeon before any transfer.",
      "C": "Give a beta blocker to normalize the rate and transfer him as planned to free the bed.",
      "D": "Transfer him to step-down and arrange a routine review by the primary team tomorrow."
    },
    "answer": "B",
    "explanation": "A rising heart rate on day 3 can signal a leak or bleeding and needs evaluation first. A note to watch does not assess it. A beta blocker hides the warning. Step-down with next-day review delays diagnosis.",
    "id": 357
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "Which transfer instruction gives the receiving ward the most useful safety information?",
    "options": {
      "A": "Call if the temperature is above 40, systolic below 70 or urine is absent for 12 hours.",
      "B": "He had a complicated ICU stay with multiple issues that are described in the progress notes.",
      "C": "Routine observations every 8 hours are sufficient now that he has left the intensive care unit.",
      "D": "Call for respiratory rate above 24, systolic below 100 or urine under 30 mL hourly for 2 hours."
    },
    "answer": "D",
    "explanation": "Numerical triggers tell staff exactly when to act. Vague requests to watch closely give no threshold. Referring to notes buries risk. Eight hourly observations are too infrequent for a recent ICU patient.",
    "id": 358
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "A man is leaving after an open colectomy for cancer. He is mobile and eating. What should be considered regarding clot prevention?",
    "options": {
      "A": "Stop all prophylaxis at discharge, since walking removes the thrombosis risk after major surgery.",
      "B": "Start therapeutic anticoagulation at full dose for 6 months as routine protection after cancer surgery.",
      "C": "Extended low molecular weight heparin prophylaxis for about 28 days if bleeding risk permits.",
      "D": "Prescribe aspirin alone for 7 days, which is equivalent protection after any abdominal operation."
    },
    "answer": "C",
    "explanation": "Cancer surgery in the abdomen or pelvis carries prolonged risk, and extended prophylaxis reduces it. Walking does not remove risk. Full treatment dosing has no indication without thrombosis and adds bleeding. Short aspirin is not equivalent for this population.",
    "id": 359
  },
  {
    "domain": "recovery",
    "chapter": 36,
    "question": "A patient started on quetiapine and pantoprazole in the ICU is going to the ward eating, calm and off steroids. Best action?",
    "options": {
      "A": "Continue both drugs at discharge to home, since they were started for a medical reason.",
      "B": "Review each indication, stop or date the antipsychotic and acid drug, and document the decision.",
      "C": "Stop all his medications, including home drugs, to begin with a clean list on the ward.",
      "D": "Leave the list unchanged and ask the primary care doctor to sort it out after discharge."
    },
    "answer": "B",
    "explanation": "Transfer is the point to review indications and stop drugs that no longer apply. Continuing them risks harm and long-term use. Stopping everything removes essential home therapy. Deferring to primary care often means nobody acts.",
    "id": 360
  }
];
