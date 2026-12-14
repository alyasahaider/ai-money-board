Page image: https://zindi-public-release.s3.eu-west-2.amazonaws.com/uploads/competition/image/788/thumb_879cb832-9742-422e-bc64-93cd50c1c072.png

Zindi

CompeteJobsLearnChatLeaderboardFor Organisations

More 

PartnersMeet the teamPressCase studiesAI4EAC

Sign in

Primary competition visual

#### FarmEdge TinyML Challenge  by ITU

$1 000 USD

3 months left

Skills you will learn

Data visualisation

Data analysis

GIS

Data storytelling

232 joined

62 active

InfoDataLeaderboard

Join

Starti

04 Dec 26

Closei

01 Mar 27

Reveali

02 Mar 27

Can low-cost, offline AI help smallholder farmers track crop growth and predict yields?

Smallholder farmers in the Guinea Savanna and Sudan Savanna zones of sub-Saharan Africa make high-stakes decisions every season: which crop variety to plant, how much harvest to expect, and whether the crop is developing on track week by week. Agronomists are scarce, internet connectivity is unreliable, and most digital advisory tools depend on a smartphone and a cloud connection that many farmers do not have.

A low-cost device that runs AI entirely offline, at the edge of the farm, can close this gap. The FarmEdge challenge is built on the LSACROFT Cowpea and Maize Variety Trial Dataset, collected weekly over a full growing season at Sumbrungu, Bolgatanga, in the Upper East Region of Ghana. It covers six crop varieties (three cowpea and three maize) with soil sensor, environmental and irrigation data, and weekly photos of the plants.

Build one offline firmware project for the classic ESP32\. It must classify the growth stage of a maize or cowpea plant from a photo and use one row of soil, weather and irrigation readings to predict end-of-season grain yield, current plant height and leaf count. Participants can develop and run their demos with the supplied QEMU simulator. 

Small, fast models make it possible to build crop advisory devices that cost under USD 10, run on batteries or small solar panels, and work with no internet, no smartphone and no subscription. Every kilobyte and millisecond saved lowers hardware cost and energy use, which is what decides whether such a device can reach a smallholder farmer.

The challenge also builds practical embedded AI skills among undergraduate, postgraduate and PhD students in Ghana, Zambia, Nigeria and other Guinea Savanna and Sudan Savanna countries, whose climate and soils are similar to the Bolgatanga trial site. Winning approaches will inform the next version of the LSACROFT handheld soil analysis device. The challenge contributes to SDG 2 (Zero Hunger), SDG 9 (Industry, Innovation and Infrastructure) and SDG 13 (Climate Action).

Institute of the Council for Scientific and Industrial Research (CSIR)

CSIR-INSTI is an institute of the Council for Scientific and Industrial Research (CSIR), Ghana, and the national centre for scientific and technological information. Its Electronics Department carries out research in embedded systems, IoT and edge AI for agriculture and health.

Development of a Low-cost Soil Analysis Device for Real-time Soil Monitoring, Crop Recommendation, and Fertilizer Optimization (LSACROFT) is a Ghana-Zambia research project funded by the Ministry of Environment, Science and Technology (MEST), Ghana, and the National Science and Technology Council (NSTC), Zambia. 

The project received cloud credits from the International Telecommunication Union (ITU) AI for Good, which will be used for AI design. It brings together nine institutions from Ghana and Zambia. From Ghana: CSIR-Institute for Scientific and Technological Information (CSIR-INSTI), Bolgatanga Technical University (BTU), Ghana Communication Technology University (GCTU), Dr. Hilla Limann Technical University (DHLTU), CSIR-Water Research Institute (CSIR-WRI) and the University of Business and Integrated Development Studies (UBIDS). 

From Zambia: the University of Zambia (UNZA), Golden Valley Agricultural Research Trust (GART) and the National Remote Sensing Center (NRSC). 

The project has developed a low-cost, nine-parameter handheld soil sensing device with on-device TinyML inference and has released the Cowpea and Maize Variety Trial Dataset openly on Mendeley Data.

Prizes

🌍Overall Best Global: $400 – Winning solution may be considered for journal publication.

🌍Best African: $300 – Highest-ranked eligible African entrant.

🎓Best Undergraduate: $300 – Highest-ranked eligible undergraduate entrant.

There are 3 000 Zindi points available. You can read more about Zindi points here.

Evaluation

Phase 1 - Demo transcript and shortlist

Submit a Markdown (.md) transcript of your offline classic ESP32 demo. Use the supplied QEMU simulator or a physical classic ESP32\. Show one photo and its predicted growth stage, and one sensor input with its yield, height and leaf-count predictions. Identify the firmware version you ran.

Zindi’s LLM Judge scores transcripts out of 100\. Scores above 60 require a reproducible breakthrough on both shared development folds, with a relevant comparator and a controlled experiment. Each team or solo entrant may submit up to three transcripts. Your highest eligible score counts. If scores tie, the earlier eligible transcript ranks first.

Use the two shared development folds in FarmEdge\_Tools.zip to compare with the frozen reference. Report each fold’s manifest SHA-256, coverage and validation metrics. Higher scores require the published fold hashes and comparable evidence. The organisers can check that evidence before confirming the shortlist. The five highest-ranked eligible entries advance with the exact project described in their best eligible transcript.

Phase 2 - Final hardware evaluation

The organisers review and rebuild the shortlisted projects, then run both tasks on the same physical classic ESP32-DevKitC using the organiser-held evaluation split.

The Accuracy Score weights stage F1 and the three sensor skills equally. The Efficiency Score weights normalised latency (40%), application flash (40%) and accounted RAM (20%). Final Score = Accuracy Score × (0.5 + 0.5 × Efficiency Score). Final Score determines the hardware ranking and prize order. Hardware ties go to the higher Accuracy Score. There is no minimum hardware Accuracy Score.

See FarmEdge\_Guide.md in the Data section for the build and replay instructions, benchmark evidence, serial protocol, scoring formulas and finalist project checklist.

Rules

* Languages and tools: You may only use open-source languages and tools in building models for this challenge.
* Who can compete: Open to all
* Submission limits: up to three Markdown transcript submissions per team or solo entrant in total.
* Team size: Max team size of 4
* Leaderboard and final evaluation. The transcript leaderboard ranks entrants by their highest eligible LLM Judge score. The top five advance to the hardware evaluation.
* Data sharing: CC BY 4.0 for the public dataset. Use only the supplied training files for training, tuning and validation.
* Code review: the organisers reproduce the firmware corresponding to the highest-scoring eligible transcript of each shortlisted entrant.
* Code sharing: Multiple accounts, or sharing of code and information across accounts not in teams, is not allowed and will lead to disqualification.

ENTRY INTO THIS CHALLENGE CONSTITUTES YOUR ACCEPTANCE OF THESE OFFICIAL CHALLENGE RULES.

Full Challenge Rules

This challenge is open to all.

Teams and collaboration

You may participate in challenges as an individual or in a team of up to four people. When creating a team, the team must have a total submission count less than or equal to the maximum allowable submissions as of the formation date. A team will be allowed the maximum number of submissions for the challenge, minus the total number of submissions among team members at team formation. Prizes are transferred only to the individual players or to the team leader.

Multiple accounts per user are not permitted, and neither is collaboration or membership across multiple teams. Individuals and their submissions originating from multiple accounts will be immediately disqualified from the platform.

Code must not be shared privately outside of a team. Any code that is shared, must be made available to all challenge participants through the platform. (i.e. on the discussion boards).

The Zindi data scientist who sets up a team is the default Team Leader but they can transfer leadership to another data scientist on the team. The Team Leader can invite other data scientists to their team. Invited data scientists can accept or reject invitations. Until a second data scientist accepts an invitation to join a team, the data scientist who initiated a team remains an individual on the leaderboard. No additional members may be added to teams within the final 5 days of the challenge or last hour of a hackathon.

The team leader can initiate a merge with another team. Only the team leader of the second team can accept the invite. The default team leader is the leader from the team who initiated the invite. Teams can only merge if the total number of members is less than or equal to the maximum team size of the challenge.

A team can be disbanded if it has not yet made a submission. Once a submission is made individual members cannot leave the team.

All members in the team receive points associated with their ranking in the challenge and there is no split or division of the points between team members.

Datasets, packages and general principles

The solution must use publicly-available, open-source packages only.

You may use only the datasets provided for this challenge. 

You may use pretrained models as long as they are openly available to everyone.

Automated machine learning tools such as automl are not permitted.

The Task 1 confidence field is part of the firmware’s serial output. Follow the format in FarmEdge\_Guide.md.

The public dataset is available under CC BY 4.0\. Competition submissions must be developed and validated on the supplied training split.

You must notify Zindi immediately upon learning of any unauthorised transmission of or unauthorised access to the challenge data, and work with Zindi to rectify any unauthorised transmission or access.

Your solution must not infringe the rights of any third party and you must be legally entitled to assign ownership of all rights of copyright in and to the winning solution code to Zindi.

Submissions and winning

Submit one Markdown demo transcript per attempt.

Each team or solo entrant can submit up to three transcripts in total.

Each transcript must identify the reproducible firmware project version it describes.

Your highest eligible transcript score determines your position on the shortlisting leaderboard.

The organisers evaluate the shortlisted firmware on a physical classic ESP32 using the reserved test set. The final hardware ranking uses the Final Score defined in Evaluation.

Each transcript must pass processing to receive a score. If processing fails, check the file format and ask for help on the challenge page if needed.

If you are shortlisted, the organisers will request the exact buildable project linked to your highest-scoring eligible transcript. Follow the instructions and deadline in the code request.

If your solution wins a prize category, you will be required to submit your winning solution code to us for verification, and you thereby agree to assign all worldwide rights of copyright in and to such winning solution to Zindi.

If two entries tie on the transcript leaderboard, the earlier eligible transcript ranks first. Hardware ties are handled as described in Evaluation.

The winners will be paid via bank transfer, PayPal if payment is less than or equivalent to $100, or other international money transfer platform. International transfer fees will be deducted from the total prize amount, unless the prize money is under $500, in which case the international transfer fees will be covered by Zindi. In all cases, the winners are responsible for any other fees applied by their own bank or other institution for receiving the prize money. All taxes imposed on prizes are the sole responsibility of the winners. The top winners or team leaders will be required to present Zindi with proof of identification, proof of residence and a letter from your bank confirming your banking details. Winners will be paid in USD or the currency of the challenge. If your account cannot receive US Dollars or the currency of the challenge then your bank will need to provide proof of this and Zindi will try to accommodate this.

Please note that due to the ongoing Russia-Ukraine conflict, we are not currently able to make prize payments to winners located in Russia. We apologise for any inconvenience that may cause, and will handle any issues that arise on a case-by-case basis.

Payment will be made after code review and sealing the leaderboard.

You acknowledge and agree that Zindi may, without any obligation to do so, remove or disqualify an individual, team, or account if Zindi believes that such individual, team, or account is in violation of these rules. Entry into this challenge constitutes your acceptance of these official challenge rules.

Zindi is committed to providing solutions of value to our clients and partners. To this end, we reserve the right to disqualify your submission on the grounds of usability or value. This includes but is not limited to the use of data leaks or any other practices that we deem to compromise the inherent value of your solution.

Zindi also reserves the right to disqualify you and/or your submissions from any challenge if we believe that you violated the rules or violated the spirit of the challenge or the platform in any other way. The disqualifications are irrespective of your position on the leaderboard and completely at the discretion of Zindi.

Please refer to the FAQs and Terms of Use for additional rules that may apply to this challenge. We reserve the right to update these rules at any time.

Reproducibility of submitted code 

The submitted project must rebuild and reproduce the firmware behaviour described in the qualifying transcript. The organisers decide eligibility and final scores from the verified hardware run.

Check that your archived project builds from a clean copy before submitting its transcript.

Record training seeds, dependency versions and build settings so the organisers can reproduce the submitted firmware.

Custom packages in your submission notebook will not be accepted.

You may only use tools available to everyone i.e. no paid services or free trials that require a credit card.

Read this article on how to prepare your documentation and this article on how to ensure a successful code review. 

Consequences of breaking any rules of the challenge or submission guidelines:

First offence: No prizes for 6 months and 2000 points will be removed from your profile (probation period). If you are caught cheating, all individuals involved in cheating will be disqualified from the challenge(s) you were caught in and you will be disqualified from winning any challenges for the next six months and 2000 points will be removed from your profile. If you have less than 2000 points to your profile your points will be set to 0.

Second offence: Banned from the platform. If you are caught for a second time your Zindi account will be disabled and you will be disqualified from winning any challenges or Zindi points using any other account.

Teams with individuals who are caught cheating will not be eligible to win prizes or points in the challenge in which the cheating occurred, regardless of the individuals’ knowledge of or participation in the offence.

Teams with individuals who have previously committed an offence will not be eligible for any prizes for any challenges during the 6-month probation period.

Monitoring of submissions

We will review the five shortlisted solutions after submissions close.

We reserve the right to request code from any user at any time during a challenge. You will have 24 hours to submit your code following the rules for code review (see above). Zindi reserves the right not to explain our reasons for requesting code. If you do not submit your code within 24 hours you will be disqualified from winning any challenges or Zindi points for the next six months. If you fall under suspicion again and your code is requested and you fail to submit your code within 24 hours, your Zindi account will be disabled and you will be disqualified from winning any challenges or Zindi points with any other account.

Join the largest network for   
data scientists and AI builders

AboutFAQsPrivacy PolicyTerms of UseRules

Status

© Zindi 2026