Page image: https://zindi-public-release.s3.eu-west-2.amazonaws.com/uploads/competition/image/770/thumb_aab02029-9da7-476c-aed7-1611a995d471.png

AMD Global Physical AI Behavioral Safety Challenge - Win $10 000 USD

#### AMD Global Physical AI Behavioral Safety Challenge

$10 000 USD 2 months left

Skills you will learn

Object Detection Prediction Physical AI safety AMD ROCm certification Human-robot interaction

978 joined 287 active

Start 09 Nov 26

Close 14 Feb 27

Can you predict how a robot’s next action could affect the safety of people nearby?

 

As robots move out of safety cages and into warehouses, factories and homes, they need to anticipate what nearby people will do next. In the AMD Global Physical AI Behavioral Safety Challenge, you are challenged to build AI models to help physical robots behave in a safe and predictable way when operating around people. This challenge is open to all, sponsored by AMD and powered by Zindi.

The challenge is divided into two phases:

Phase One (9 Nov 2026 - 14 Feb 2027): In this challenge, you will use simulated robot sensor data to estimate the safety risk of continuing, slowing down or stopping. Up to 40 verified teams will advance to Phase 2.

Phase Two (14 Feb - 14 Mar 2027): In this challenge, 40 invited teams will submit code that uses live sensor observations to guide a robot safely and efficiently around people in unseen simulated encounters. 

AMD supports this challenge with ROCm certification and cloud compute credits through the AMD AI Developer Program. See AMD Additional Resources for more information, and Prizes and Eligibility for eligibility requirements.

### Phase One (ends 14 Feb 2027)

Robots operating around people must recognise when normal movement could lead to unsafe proximity. Phase 1 of this challenge focuses on anticipating these situations from recent sensor observations, before a safety intervention is required.

In this challenge, you must predict the probability of a safety event 1, 2 and 3 seconds ahead, for each of three robot commands: continue at the reference speed, slow to 35% of that speed, or stop. Participants submit nine risk probabilities per example, allowing the same situation to be assessed under alternative actions.

Reliable AI-powered risk predictions for robots operating in physical spaces can support timely slowing or braking, and provide a component for later testing in closed-loop simulation. This challenge aims to develop practical skills in physical AI safety and risk mitigation, and contributes to the global effort towards better physical AI for behavioural safety.

 

Illustration: example Habitat encounters, with onboard RGB and depth views below.

### About AMD

 

AMD is a global leader in high-performance and adaptive computing, advancing AI innovation across data centers, PCs, embedded systems, and intelligent edge devices. Through its broad portfolio of CPUs, GPUs, adaptive computing technologies, and open software, AMD empowers developers and researchers to build next-generation AI applications, including physical AI and robotics.

As the sponsor of the Global Physical AI Behavioral Safety Challenge, AMD is supporting the developer community with access to compute resources, technical learning, and opportunities to strengthen their skills through the AMD AI Developer Program.

AMD Developer Resources

Build your skills, access GPU compute, and connect with the AMD developer ecosystem throughout the challenge.

AMD AI Developer Program

Evaluation

This challenge uses multi-metric evaluation. We will measure Root Mean Squared Error (RMSE) separately for each of the nine prediction columns. The leaderboard score is 1 minus the mean of those nine RMSE values, with equal weight per column.

Submit one CSV with all 2,160 IDs in the order shown in SampleSubmission.csv and nine finite probabilities between 0 and 1 per ID. The public leaderboard uses 648 episodes (30%). The private leaderboard uses the remaining 1,512 (70%).

The top 40 teams on the Phase 1 private leaderboard will be shortlisted for code review. They must provide reproducible training code, model weights, dependency versions, training data provenance and a standalone inference command. Organisers will reproduce the selected submission and run the same frozen solution on an independent, undisclosed verification set using the documented input format.

Prizes and Eligibility

This challenge represents Phase One of the AMD Global Physical AI Behavioral Safety Challenge. After Phase One closes on 14 February, Zindi will shortlist the top 40 teams on the Phase One private leaderboard for code review. Up to 40 teams that pass review and meet the eligibility requirements will advance to Phase Two to compete for a total prize pool of $10,000 USD.

🥇 1st place: $5,000USD

🥈 2nd place: $3,000USD

🥉 3rd place: $2,000USD

Final rankings will be based on private leaderboard scores, subject to eligibility and reproducibility checks. If you are eligible for Phase 2, you will be contacted by the challenge organisers after 14 February.

In order to be selected for Phase Two and win prizes in the this challenge, all participants: 

1. Must sign up to the AMD AI Developer Programme.
2. Must complete the AMD ROCm Associate certification
3. Must demonstrate the use of AMD hardware or software in their code submission

There are 10,000 Zindi points available. You can read more about Zindi points here.

Rules

By submitting your information, you agree to the Official Challenge Rules governing this promotion, Zindi Platform Terms and Conditions and Zindi Privacy Policy. You can read about how AMD handles your personal data, your personal data rights, and how you can contact us in the AMD Privacy Notice.

- Languages and tools: You may only use open-source languages and tools in building models for this challenge.
- Who can compete: Open to all
- Submission Limits: 10 submissions per day, 200 submissions overall.
- Team size: Max team size of 4
- Public-Private Split: Zindi maintains a public leaderboard and a private leaderboard for each challenge. The Public Leaderboard includes approximately 30% of the test dataset. The private leaderboard will be revealed at the close of the challenge and contains the remaining 70% of the test set.
- Data Sharing: Phase One RGB-D test observations are available in TestInputs.zip on the Data tab for inference only. Separately downloaded simulator assets remain subject to their upstream terms. See THIRD_PARTY_NOTICES.md in the training generator for source credits.
- Code Review: Zindi will email the provisional top 40 teams on the Phase One private leaderboard. Teams have 48 hours from the email to submit their code for qualification review. Final prize review is separate.
- Code sharing: Multiple accounts, or sharing of code and information across accounts not in teams, is not allowed and will lead to disqualification.

ENTRY INTO THIS CHALLENGE CONSTITUTES YOUR ACCEPTANCE OF THESE OFFICIAL CHALLENGE RULES.

#### Full Challenge Rules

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

For Phase One, you may use the provided training data and independent training episodes generated with the provided simulator. Keep a record of how you generated any additional data. Test is for inference only. 

You may use pretrained models as long as they are openly available to everyone.

Automated machine learning tools such as automl are not permitted.

If the error metric requires probabilities to be submitted, do not set thresholds (or round your probabilities) to improve your place on the leaderboard. In order to ensure that the client receives the best solution Zindi will need the raw probabilities. This will allow the clients to set thresholds to their own needs.

The dataset licence governs use and sharing of challenge data. Separately downloaded simulator assets remain subject to their upstream licences.

You must notify Zindi immediately upon learning of any unauthorised transmission of or unauthorised access to the challenge data, and work with Zindi to rectify any unauthorised transmission or access.

Your solution must not infringe the rights of any third party and you must be legally entitled to assign ownership of all rights of copyright in and to the winning solution code to Zindi.

Submissions and winning

You may make a maximum of 10 submissions per day.

You may make a maximum of 200 submissions for this challenge.

Before the end of the challenge you need to choose 2 submissions to be judged on for the private leaderboard. If you do not make a selection your 2 best public leaderboard submissions will be used to score on the private leaderboard.

During the challenge, your best public score will be displayed regardless of the submissions you have selected. When the challenge closes your best private score out of the 2 selected submissions will be displayed.

Both Phase One leaderboards use the same score: 1 minus the mean of the nine per-column RMSE values. The public leaderboard uses 30% of Test and the private leaderboard uses the remaining 70%. The private ranking is revealed when Phase 1 closes. Qualification for Phase 2 is confirmed after code review.

Note that to count, your submission must first pass processing. If your submission fails during the processing step, it will not be counted and not receive a score; nor will it count against your daily submission limit. If you encounter problems with your submission file, your best course of action is to ask for advice on the challenge page.

If you are shortlisted for Phase One verification or the final prize review, we will email you to request your code. On receipt of email, you will have 48 hours to respond and submit your code following the Reproducibility of submitted code guidelines detailed below. Failure to respond will result in disqualification.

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

Check that your code runs before submitting it. A solution that cannot be reproduced may be ineligible for Phase 2 or prizes under the applicable review rules.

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

For Phase One qualification, Zindi reviews the provisional top 40 teams on the private leaderboard. Teams have 48 hours from the request email to submit their code.

Zindi may also request code during the challenge under its standard competition rules. Such requests are separate from Phase One qualification review.

© Zindi 2026

09 November 2026 at 08:00

Submission close = 14 February 2027 at 18:29 Submission selection close = 14 February 2027 at 18:59