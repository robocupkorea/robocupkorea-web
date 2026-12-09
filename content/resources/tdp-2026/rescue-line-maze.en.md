---
kind: "resource"
id: "rescue-line-maze.en"
title: "Rescue Line, Maze TDP [ENG]"
locale: "en"
published: true
notionId: "2d4b858854e0807f8522ea55f2b31733"
---

:::callout {"color": "gray_background", "icon": null}


- Produced for the 14th Korea RoboCup Open. (2025.12.26)
  - Based on [https://rescue.rcj.cloud/documents](https://rescue.rcj.cloud/documents)
- Rules have been updated with additional details. There are no changes to the submission requirements. (2026.01.27)
:::



| **League** | **Sheet** | **Poster** | **Video** | **Research Notebook** |
| --- | --- | --- | --- | --- |
| [Rescue Line (U12, U19)](https://robocupkorea.org/en/leagues/robocup-junior/rescue-line) | ○ | ○ | ○ | ✕ |
| [Rescue Maze (No age division)](https://robocupkorea.org/en/leagues/robocup-junior/rescue-maze) | ○ | ○ | ○ | ✕ |

<span data-color="green_background">**This document includes guidance for the Sheet only. Please refer to the regulations for Poster and Video requirements.**</span>

- [View Rescue Line (U12, U19) Rules →](https://robocupkorea.org/en/leagues/robocup-junior/rescue-line)
- [View Rescue Maze (No age division) Rules →](https://robocupkorea.org/en/leagues/robocup-junior/rescue-maze)



---

### **Technical Description Paper (TDP) Submission Overview**

This document serves as the official guideline for the preparation and submission of the Technical Description Paper (TDP) for the **RoboCupJunior Rescue Line, Maze** leagues. All participating teams are required to adhere to the following regulations and submit their documents within the deadline.

**1. Submission Specifications**

- **File Format:** PDF format (Mandatory)
- **Language:** Korean or English
- **Length:** Recommended within 10 pages (including the cover page)
- **File Naming:** `League_TeamName_TDP.pdf`
  - (e.g., RescueLine\_TeamAlpha\_TDP.pdf)

**2. Submission Deadline & Method**

- **Deadline:** (Please check the announcements!)
- **Submission Channel:** <span data-color="gray_background">**info@robocupkorea.org**</span>
- **Note:** Submissions received after the deadline may be subject to point deductions or disqualification according to competition rules.

**3. Evaluation Criteria**

- The TDP is a critical component that accounts for a significant portion of the total score.
- The **\[Rubrics Table\]** provided below outlines the actual standards used for scoring.
- Please review the scoring rubrics **before** drafting your TDP document.

---

### 1. Project Planning - from Design to Deployment

| ****Key Elements**** | **1-2 Points** | **3-4 Points** | **5-6 Points** |
| --- | --- | --- | --- |
| ****Requirements definition**** | Little sign of a list of requirements to be achieved, without any justification related to the restrictions imposed by the challenges that must be overcome in the competition. | Shows an incomplete list of requirements that must be achieved to succeed in the competition. There is a lack of definitions of what needs to be done in terms of hardware or software design, or it disregards restrictions imposed by the challenges. | Clear definition of requirements on the robot design, algorithm design, and development schedule in order to achieve success in the competition, considering competition rules and challenges. |
| ****Overall Project Plan / Integration Plan / System Engineering**** | Little sign of stages of milestones, vague planning. Most tasks are done at the moment of decision. <br> Lacks a well-defined integration plan. Communication between parts is unclear, and the connection between components is not apparent. Also specific requirements addressed by each component are not evident. | Show signs of stages with milestones, sort of a project planning, however, team members were not assigned to work or a timeline schedule was not presented. <br> Shows informative and structured integration plan, however, there is a lack of clarity in the connection/communication between the parts or in which requirements are being met by each developed component. | Clear progressive milestones with members assignment and scheduled timeline. It can be used as an overarching guide. Gates to review project progress were also included. It can be used as an overarching guide. <br> Clearly shows a well-illustrated integration plan. Connection/communication between parts is clearly structured. Requirements to be achieved by each developed part are clearly defined. |

### 2. Mechanical Design & Manufacturing (Structural Parts)

| ****Key Elements**** | **1-2 Points** | **3-4 Points** | **5-6 Points** |
| --- | --- | --- | --- |
| ****Mechanical design structure and diagrams**** | Only rudimentary explanation and shows some diagrams to illustrate the mechanical design. Diagrams are hard to follow. | Detailed explanation of the mechanical design with some good diagrams that are fairly easy to follow. | Excellent explanation of the mechanical design. Has clear, quality diagrams that are easy to understand. |
| ****Sub-module design and workability**** | Includes some level of how the system is composed of interacting parts (sub-modules) but is confusing. | Give a good amount of design proof to provide a view of the entire system and its interacting parts (modules). Describes the paths of interaction between parts, with diagrams. | Clearly identifies the major internal system interfaces and their interacting parts. Describes pathways with diagrams and design illustrations. |
| ****Maker and/or innovative solutions**** | Robot has non-essential mechanical elements designed by the team, built manually, cut by laser or 3D printed. Or, the robot features mechanical elements composed of the integration of parts from kits from different brands. | Robot has essential mechanical elements designed by the team, built manually, cut by laser or 3D printed. The proposed design is an adaptation of an existing solution, functional and gives the team some competitive advantage. | Robot has structure, chassis, wheels, claw, designed by the team, built manually, cut by laser or 3D printed. The proposed design is innovative, functional and gives the team a competitive advantage. |
| ****Reliability Tests and quality assurance**** | Show some kind of tests, but only simple ones, and doesn't keep reliability in mind. | Shows more detailed test cases with some quality assurance and reliability tests. | Clearly shows thoughtful tests, quality assurance, and integration plans. |

### 3. Electronic Design & Manufacturing (Sensors, Controller, Power)

| ****Key Elements**** | **1-2 Points** | **3-4 Points** | **5-6 Points** |
| --- | --- | --- | --- |
| ****Electronic design structure and diagrams**** | Only rudimentary explanation of the used tools and some diagrams to illustrate the electronic design. Diagrams are hard to follow. | Detailed explanation of the electronic design and the used tools with some good diagrams that are fairly easy to follow. | Excellent explanation of the electronic design and the used tools. Has clear, quality diagrams that are easy to understand. |
| ****Sub-module design and workability**** | Includes some level of how the system is composed of interacting parts (sub-modules) but is confusing. | Give a good amount of design proof to provide a view of the entire system and its interacting parts (modules). Describes the paths of interaction between parts, with diagrams. | Clearly identifies the major internal system interfaces and their interacting parts. Describes pathways with diagrams and design illustrations. |
| ****Maker and/or innovative solutions**** | Robot has non-essential electronic elements designed and integrated by the team. Or, the robot features electronic elements composed of the integration of parts from kits from different brands. | Robot has essential electronic elements designed by the team, integrated into a circuit board. The proposed design is an adaptation of an existing solution, functional and gives the team some competitive advantage. | Robot has the main controller integrated with sensors and actuators on an (or more) electronic circuit board(s) designed and assembled by the team. The proposed design is innovative, functional and gives the team a competitive advantage. |
| ****Reliability Tests and quality assurance**** | Show some kind of tests, but only simple ones, and doesn't keep reliability in mind. | Shows more detailed test cases with some quality assurance and reliability tests. | Clearly shows thoughtful tests, quality assurance, and integration plans. |

### 4. Software

| ****Key Elements**** | **1-2 Points** | **3-4 Points** | **5-6 Points** |
| --- | --- | --- | --- |
| ****Architecture design with diagrams such as flowchart, UML, pseudocode**** | Only rudimentary explanation of tools and software design showing some diagrams to visualize the structure and function of the code. Diagrams may be hard to follow. | Detailed explanation of tools used and the software design with some good diagrams that are fairly easy to follow. | Excellent explanation of the software architecture and used tools. Has clear, quality diagrams that are easy to understand. |
| ****Innovative solutions**** | Software has non-essential elements developed in an innovative way. The proposed procedure is an adaptation of an existing solution, functional, but gives the team no or very little competitive advantage. | Software has one or more essential elements developed in an innovative way. The proposed procedure is an adaptation of an existing solution, functional and gives the team some competitive advantage. | Software has its main structure and one or more essential elements developed in an innovative way. The proposed design is innovative, functional and gives the team a great competitive advantage. |
| ****Reliability Tests and quality assurance**** | Show some kind of tests, but only simple ones, and doesn't keep reliability in mind. | Shows more detailed test cases with some quality assurance and reliability tests. | Clearly shows thoughtful tests, quality assurance, and integration plans. |

### 5. Performance Evaluation (Competition Challenges)

| ****Key Elements**** | **1-2 Points** | **3-4 Points** | **5-6 Points** |
| --- | --- | --- | --- |
| ****Reliability Testing and Quality Assurance**** | Show some kind of test cases but only simple ones, and lacking keeping reliability in mind. Shows little understanding of what the problem is and how to improve on it. | Shows detailed reliability tests and quality assurance. Includes somewhat insightful evaluation of the problem, but no plans on how to improve on it. | Clearly shows detailed reliability tests and quality assurance. Includes very insightful evaluation of the problem, e.g., which module causes difficulties and shows how it was fixed. |

### 6. Document

| ****Key Elements**** | **1-2 Points** | **3-4 Points** | **5-6 Points** |
| --- | --- | --- | --- |
| ****Contents, Conciseness and Clarity**** | Documentation does not cover all aspects of the TDP, sometimes lacks clarity, and is too lenghtly in some parts. | Documentation covers most aspects of the TDP, is fairly easy to follow and concise. | Documentation includes all parts of the TDP, has a very clear structure, that is easy to follow and concise. |
| ****Formatting**** | Documentation does not follow the intended formatting and is hard to read. | Documentation is formatted well and is easy to read. | Excels at good formatting, and makes the information more accessible for the reader, e.g. highlighting, labeling, etc. |

---

### Other

For additional inquiries, please contact **info@robocupkorea.org**.
