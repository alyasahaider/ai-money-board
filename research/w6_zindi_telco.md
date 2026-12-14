Page image: https://zindi-public-release.s3.eu-west-2.amazonaws.com/uploads/competition/image/779/thumb_447f8a7e-ae44-48b3-85b8-0c75539e771d.png

TelcoRetrieve Challenge: Unlocking Telco Knowledge - Win €25 000 EUR

#### TelcoRetrieve Challenge: Unlocking Telco Knowledge by ITU

€25 000 EUR ~1 month left

Skills you will learn

Retrieval-Augmented Generation (RAG) NLP LLM fine-tuning

1075 joined 435 active

Start 13 Nov 26

Enrolments close 06 Jan 27

Close 13 Jan 27

Can you build an AI system that delivers accurate, trustworthy answers grounded in telco standards?

Telcos are rapidly adopting AI across software development, customer care and network operations. In such a complex, regulated industry, scaling AI means ensuring its outputs are accurate, reliable and trustworthy, particularly challenging the area of telco standards. 

Published by standards development organisations such as 3GPP, ETSI, ITU-T, TM Forum and CAMARA, they run to millions of pages and are continuously updated across releases. Engineers often need answers tied to a specific specification, interface or release, yet generic large language models (LLMs) can produce inaccurate citations, confuse similar interfaces across releases, or rely on outdated training data.

In this challenge, you will work with TelcoRetrieve, an open, vendor-neutral retrieval-augmented generation (RAG) pipeline developed by GSMA that retrieves information directly from telco standards and cites the source documents, so answers can be verified. Your task is to improve the accuracy and efficiency of telco question answering, in both what the pipeline retrieves and what the model generates.

You can improve the retrieval pipeline through better chunking, enrichment, hybrid search and reranking; or fine-tune the pipeline’s models, including the generator and embedder. Submissions are scored on answer accuracy grounded in telco standards, alongside token efficiency. The challenge runs in two stages: a public phase for testing and refining your approach, and a private phase using a held-out evaluation set to determine final rankings, so that winning solutions generalise rather than fit the public data.

More reliable grounding will make RAG systems more useful for telco engineers, vendors and standards bodies. Applications include interoperability testing, checking implementations against specifications, navigating standards, and reducing manual cross-referencing. Because TelcoRetrieve is open and vendor-neutral, the methods developed here can be adopted across systems and organisations, giving the wider telecoms ecosystem a more dependable way to use its standards.

 

GSMA

The GSMA is a global organisation unifying the mobile ecosystem to discover, develop and deliver innovation foundational to positive business environments and societal change. Our vision is to unlock the full power of connectivity so that people, industry, and society thrive. Representing mobile operators and organisations across the mobile ecosystem and adjacent industries, the GSMA delivers for its members across three broad pillars: Connectivity for Good, Industry Services and Solutions, and Outreach. 

This activity includes advancing policy, tackling today’s biggest societal challenges, underpinning the technology and interoperability that make mobile work, and providing the world’s largest platform to convene the mobile ecosystem at the MWC and M360 series of events.

Advanced Micro Devices, Inc. (AMD) 

AMD (NASDAQ: AMD) drives innovation in high-performance and AI computing to solve the world’s most important challenges. Today, AMD technology powers billions of experiences across cloud and AI infrastructure, embedded systems, AI PCs and gaming. With a broad portfolio of AI-optimized CPUs, GPUs, networking and software, AMD delivers full-stack AI solutions that provide the performance and scalability needed for a new era of intelligent computing. 

ITU (International Telecommunication Union)

The International Telecommunication Union (ITU) is the United Nations agency for digital technologies, driving innovation for people and the planet with 194 Member States and a membership of over 1,000 companies, universities, civil society, and international and regional organizations. Established in 1865, ITU coordinates the global use of the radio spectrum and satellite orbits, establishes international technology standards, drives universal connectivity and digital services, and is helping to make sure everyone benefits from sustainable digital transformation, including the most remote communities. From artificial intelligence (AI) to quantum, from satellites and submarine cables to advanced mobile and wireless broadband networks, ITU is committed to connecting the world and beyond

 

IEEE 

IEEE is the world’s largest technical professional organization and is a public charity dedicated to advancing technology for the beneﬁt of humanity. Through its highly cited publications, conferences, technology standards, and professional and educational activities, IEEE is a trusted voice across fields ranging from aerospace systems, computers, and telecommunications to biomedical engineering, electric power, and consumer electronics. Learn more at https://www.ieee.org.

ETSI

ETSI is one of only three bodies officially recognised by the European Union as a European Standards Organisation (ESO). It is an independent, not-for-profit body dedicated to ICT standardisation. With over 900 member organisations from more than 60 countries across five continents, ETSI offers an open and inclusive environment for members representing industry, research institutions, academia, governments, and public bodies. ETSI supports the timely development, ratification, and testing of globally applicable standards for ICT-enabled systems, applications, and services across all sectors. ETSI is the co-founding partner of 3GPP, the global partnership project which standardises all generations of mobile technologies.

Huawei

Founded in 1987, Huawei is a leading global provider of information and communications technology (ICT) infrastructure and smart devices. We have approximately 213,000 employees and we operate in more than 170 countries and regions, serving more than 3 billion people around the world. We are committed to bringing digital to every person, home and organization for a fully connected, intelligent world. 

University College London 

University College London consistently ranks among the world’s top universities, celebrated globally for its exceptional research power and academic reputation. As a member of the prestigious Russell Group and a perennial top 10 fixture in the QS World University Rankings, UCL is recognized for producing world-leading research with real-world impact.

University of Leeds 

The University of Leeds is a leading research-intensive university and a member of the prestigious Russell Group in the UK. It is renowned for the quality of its teaching, research, and global impact. With a diverse student community from over 140 countries, the university offers a wide range of undergraduate and postgraduate programmes across disciplines including engineering, medicine, business, social sciences, and the arts. The University of Leeds is committed to addressing global challenges through innovation, collaboration, and excellence in education and research.

Unisinos (University of Vale do Rio dos Sinos) 

The Universidade Do Vale Do Rio Dos Sinos (UNISINOS), established in 1999, is a Brazilian private university with the main campus located in Southern Brazil, in the city of Sao Leopoldo. The Schools are innovative and provide a new transverse ingredient, which is to articulate, integrate and promote theoretical and methodological discussions in the pursuit of academic excellence from theme strategically defined by Unisinos. Although each School offers a set of courses, programs, projects and research activities in differents technical and non technical areas, inclding several fields of engineering. The Escola da Industria Criativa offers programmes in design.Unisinos implements internationalization initiatives within its different levels of education, counting with the support of the Office of International and National Relations. These actions reflect the strategy of making the University a global research institution, aiming to promote regional development based on international standards of excellence.

Evaluation

1. This challenge uses multi-metric evaluation. There are two error metrics: Accuracy and Token efficiency.

The final score on the leaderboard is the weighted mean of the two evaluation metrics.

```
Metric               	  	Weighting
```

```
Accuracy           	          0.7
```

```
Token efficiency                  0.3
```

Accuracy measures how often your submitted answers are correct. Each predicted answer in the answer column is compared against the ground truth, and the score represents the percentage of questions answered correctly. A higher accuracy score indicates that your solution produces more reliable answers.

Submissions scoring below 80% will appear on the leaderboard, however, participants must achieve at least 80% overall accuracy to be eligible for selection among the final top 10 participants.

Token Efficiency measures how efficiently your solution uses tokens in the input_prompt column. The total number of tokens across all submitted prompts is compared against a baseline of 850 tokens per question (85,000 tokens for the 100 public questions). Shorter prompts achieve higher scores, encouraging participants to retrieve and provide only the most relevant information while minimising unnecessary context. Tokens are counted using the cl100k_base tokenizer, and each individual prompt must not exceed 4,096 tokens.

#### Evaluation Process

- 13 November 2026 – 8 January 2027: Public Evaluation

The first 100 questions will be released at the start of the challenge. Participants will submit their answers to Zindi, where they will be evaluated using the two published metrics: Accuracy and Token Efficiency. Scores will be displayed on the public leaderboard, allowing participants to receive feedback and improve their solutions throughout this phase.

Submissions: 40 total, 2 per day

- 8 January – 13 January 2027: Final Evaluation Questions

Five days before submissions close, an additional 200 previously unseen questions will be released. Participants must generate and submit answers to these questions before the submission deadline on 13 January 2027. Scores on these 200 questions will determine which participants advance to code review. This ensures that finalists are selected based on their ability to generalise to new questions rather than optimise solely for the initial public question set.

Submissions: 8 total, 2 per day

- 13 January 2027: Finalist Selection

The top 10 participants, ranked according to their scores on the additional 200 questions, will be selected to advance to code review.

- 15 January – 31 January 2027: Code Review and Final Results

The Zindi team will review the finalists' submitted code to verify compliance with the challenge rules and reproducibility of their results. The code will be executed on hardware specified for this challenge and evaluated against a new, previously unseen set of questions using the same two metrics: Accuracy and Token Efficiency. This final evaluation will confirm that solutions can generalise to unseen questions and perform within the required model and hardware constraints. Final rankings will be determined based on this evaluation, subject to successful code review, and the final leaderboard will be announced.

Prizes

🥇 1st: €8,000 USD + MWC Barcelona Leader Pass (worth €2,000) + up to €1,500 USD in costs to attend MCW Barcelona in March 2027 (one representative)

🥈 2nd: €5,000 USD + MWC Barcelona Leader Pass (worth €2,000) + up to €1,500 USD in costs to attend MCW Barcelona in March 2027 (one representative)

🥉 3rd: €3,500 USD + MWC Barcelona Leader Pass (worth €2,000) + up to €1,500 USD in costs to attend MCW Barcelona in March 2027 (one representative)

4️⃣ 4th: €2,000 USD

5️⃣ 5th: €1,500 USD

There are 10,000 Zindi points available. You can read more about Zindi points here.

Rules

- Languages and tools: You may only use open-source languages and tools in building models for this challenge.
- Who can compete: Open to all
- Submission Limits: 2 submissions per day, 40 submissions overall for first Phase. 2 submissions per day, 8 total for second Phase.
- Team size: Max team size of 3
- Public-Private Split: Zindi maintains a public leaderboard and a private leaderboard for each challenge. The Public Leaderboard includes approximately 33.3% of the test dataset. The private leaderboard will be revealed at the close of the challenge and contains the remaining 66.7% of the test set.
- Data Sharing: CC-BY SA 4.0 license
- Code Review: Top 10 on the private leaderboard will receive an email requesting their code at the close of the challenge. You will have 48 hours to submit your code.
- Code sharing: Multiple accounts, or sharing of code and information across accounts not in teams, is not allowed and will lead to disqualification.

ENTRY INTO THIS CHALLENGE CONSTITUTES YOUR ACCEPTANCE OF THESE OFFICIAL CHALLENGE RULES.

Full Challenge Rules

This challenge is open to all.

Teams and collaboration

You may participate in challenges as an individual or in a team of up to three people. When creating a team, the team must have a total submission count less than or equal to the maximum allowable submissions as of the formation date. A team will be allowed the maximum number of submissions for the challenge, minus the total number of submissions among team members at team formation. Prizes are transferred only to the individual players or to the team leader.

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

If the error metric requires probabilities to be submitted, do not set thresholds (or round your probabilities) to improve your place on the leaderboard. In order to ensure that the client receives the best solution Zindi will need the raw probabilities. This will allow the clients to set thresholds to their own needs.

You are allowed to access, use and share challenge data for any commercial, non-commercial, research or education purposes, under a CC-BY SA 4.0 license.

You must notify Zindi immediately upon learning of any unauthorised transmission of or unauthorised access to the challenge data, and work with Zindi to rectify any unauthorised transmission or access.

Your solution must not infringe the rights of any third party and you must be legally entitled to assign ownership of all rights of copyright in and to the winning solution code to Zindi.

Submissions and winning

2 submissions per day, 40 submissions overall for first Phase. 2 submissions per day, 8 total for second Phase.

Before the end of the challenge you need to choose 2 submissions to be judged on for the private leaderboard. If you do not make a selection your 2 best public leaderboard submissions will be used to score on the private leaderboard.

During the challenge, your best public score will be displayed regardless of the submissions you have selected. When the challenge closes your best private score out of the 2 selected submissions will be displayed.

Zindi maintains a public leaderboard and a private leaderboard for each challenge. The Public Leaderboard includes approximately 33.6% of the test dataset. While the challenge is open, the Public Leaderboard will rank the submitted solutions by the accuracy score they achieve. Upon close of the challenge, the Private Leaderboard, which covers the other 66.7% of the test dataset, will be made public and will constitute the final ranking for the challenge.

Note that to count, your submission must first pass processing. If your submission fails during the processing step, it will not be counted and not receive a score; nor will it count against your daily submission limit. If you encounter problems with your submission file, your best course of action is to ask for advice on the challenge page.

If you are in the top 10 at the time the leaderboard closes, we will email you to request your code. On receipt of email, you will have 48 hours to respond and submit your code following the Reproducibility of submitted code guidelines detailed below. Failure to respond will result in disqualification.

If your solution places 1st, 2nd, or 3rd on the final leaderboard, you will be required to submit your winning solution code to us for verification, and you thereby agree to assign all worldwide rights of copyright in and to such winning solution to Zindi.

If two solutions earn identical scores on the leaderboard, the tiebreaker will be the date and time in which the submission was made (the earlier solution will win).

The winners will be paid via bank transfer, PayPal if payment is less than or equivalent to $100, or other international money transfer platform. International transfer fees will be deducted from the total prize amount, unless the prize money is under $500, in which case the international transfer fees will be covered by Zindi. In all cases, the winners are responsible for any other fees applied by their own bank or other institution for receiving the prize money. All taxes imposed on prizes are the sole responsibility of the winners. The top winners or team leaders will be required to present Zindi with proof of identification, proof of residence and a letter from your bank confirming your banking details. Winners will be paid in USD or the currency of the challenge. If your account cannot receive US Dollars or the currency of the challenge then your bank will need to provide proof of this and Zindi will try to accommodate this.

Please note that due to the ongoing Russia-Ukraine conflict, we are not currently able to make prize payments to winners located in Russia. We apologise for any inconvenience that may cause, and will handle any issues that arise on a case-by-case basis.

Payment will be made after code review and sealing the leaderboard.

You acknowledge and agree that Zindi may, without any obligation to do so, remove or disqualify an individual, team, or account if Zindi believes that such individual, team, or account is in violation of these rules. Entry into this challenge constitutes your acceptance of these official challenge rules.

Zindi is committed to providing solutions of value to our clients and partners. To this end, we reserve the right to disqualify your submission on the grounds of usability or value. This includes but is not limited to the use of data leaks or any other practices that we deem to compromise the inherent value of your solution.

Zindi also reserves the right to disqualify you and/or your submissions from any challenge if we believe that you violated the rules or violated the spirit of the challenge or the platform in any other way. The disqualifications are irrespective of your position on the leaderboard and completely at the discretion of Zindi.

Please refer to the FAQs and Terms of Use for additional rules that may apply to this challenge. We reserve the right to update these rules at any time.

Reproducibility of submitted code 

If your submitted code does not reproduce your score on the leaderboard, we reserve the right to adjust your rank to the score generated by the code you submitted.

If your code does not run you will be dropped from the top 10. Please make sure your code runs before submitting your solution.

Always set the seed. Rerunning your model should always place you at the same position on the leaderboard. When running your solution, if randomness shifts you down the leaderboard we reserve the right to adjust your rank to the closest score that your submission reproduces.

Custom packages in your submission notebook will not be accepted.

You may only use tools available to everyone i.e. no paid services or free trials that require a credit card.

Read this article on how to prepare your documentation and this article on how to ensure a successful code review. 

Consequences of breaking any rules of the challenge or submission guidelines:

First offence: No prizes for 6 months and 2000 points will be removed from your profile (probation period). If you are caught cheating, all individuals involved in cheating will be disqualified from the challenge(s) you were caught in and you will be disqualified from winning any challenges for the next six months and 2000 points will be removed from your profile. If you have less than 2000 points to your profile your points will be set to 0.

Second offence: Banned from the platform. If you are caught for a second time your Zindi account will be disabled and you will be disqualified from winning any challenges or Zindi points using any other account.

Teams with individuals who are caught cheating will not be eligible to win prizes or points in the challenge in which the cheating occurred, regardless of the individuals’ knowledge of or participation in the offence.

Teams with individuals who have previously committed an offence will not be eligible for any prizes for any challenges during the 6-month probation period.

Monitoring of submissions

We will review the top 10 solutions of every challenge when the challenge ends.

We reserve the right to request code from any user at any time during a challenge. You will have 24 hours to submit your code following the rules for code review (see above). Zindi reserves the right not to explain our reasons for requesting code. If you do not submit your code within 24 hours you will be disqualified from winning any challenges or Zindi points for the next six months. If you fall under suspicion again and your code is requested and you fail to submit your code within 24 hours, your Zindi account will be disabled and you will be disqualified from winning any challenges or Zindi points with any other account.

© Zindi 2026

13 November 2026 at 07:00

06 January 2027 at 18:59

Submission close = 13 January 2027 at 17:25 Submission selection close = 13 January 2027 at 17:55

30 January 2027 at 19:00