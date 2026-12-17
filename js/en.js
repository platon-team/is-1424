/* English translation of the game texts. */
window.TEXTS = {
 "ui": {
  "title": "Case No.",
  "sub": "Six people. Six cases. Each began with a single decision.",
  "home": "Menu",
  "soundOn": "Sound: on",
  "soundOff": "Sound: off",
  "full": "Full screen",
  "resume": "Continue",
  "stories": "Open the cases",
  "endings": "Endings",
  "evidence": "Evidence",
  "cases": "Real cases",
  "credits": "Credits and sources",
  "next": "Next",
  "close": "Close",
  "honesty": "Honesty",
  "trust": "Trust",
  "wealth": "Future",
  "pickStory": "Which case will you open?",
  "pickHint": "Every decision changes the next scene. Some cases close early.",
  "look": "Find the evidence in the scene.",
  "act": "What will you do?",
  "filed": "This decision is on file. You will see the consequences at the end.",
  "clean": "An honest decision.",
  "lawBtn": "Read the law",
  "lawNote": "Official English text, quoted verbatim. In force as of December 2026.",
  "lawLink": "Open the official source",
  "good": "honest",
  "grey": "silent",
  "bad": "corrupt",
  "caseHead": "A similar real case",
  "caseNote": "The story is fictional. The real case below is similar only in theme.",
  "read": "Read in full:",
  "again": "Restart this case",
  "other": "Open another case",
  "archive": "Archive",
  "locked": "Not unlocked yet",
  "replay": "Watch the replay",
  "demoOn": "Demo mode: unlock everything",
  "demoOff": "Turn off demo mode",
  "notFound": "Not found",
  "pause": "Pause",
  "play": "Continue",
  "skip": "Skip to the end",
  "egg": "Connection made. You have taken the first step.",
  "opened": "Ending unlocked",
  "sent": "Sent",
  "paid": "Paid",
  "deleted": "Deleted",
  "saved": "Saved",
  "act_doc": "SIGNED",
  "splash": "Tap to begin",
  "step": "Decision #",
  "turned": "The story has taken another path",
  "nextScene": "Next scene",
  "closedNow": "Now closed",
  "result": "Case summary",
  "path": "Your path",
  "pathHint": "The red thread links your decisions. An honest decision lifts it, a wrong one pulls it down.",
  "so": "Consequence",
  "back": "Go back to this moment",
  "key": "Turning point",
  "whatif": "If you choose differently",
  "whatifHint": "The nearest turn towards each ending is shown.",
  "whatifPick": "Choose this",
  "retry": "Take this path",
  "allOpen": "Everything is unlocked",
  "chat": "Log",
  "chatHint": "Conversation log",
  "chatEmpty": "The conversation is just beginning.",
  "found": "Evidence found",
  "chose": "Decision",
  "choice": "decision",
  "kgood": "Honest decision",
  "kgrey": "Doubtful decision",
  "kbad": "Wrong decision",
  "whyEnd": "Why did it end this way?",
  "led": "After this",
  "fast": "Faster",
  "slow": "Normal speed",
  "act_of": "chose",
  "early": "This is where the case ends for you",
  "evHint": "The evidence is sorted into six cases. Choose a folder.",
  "actLead": "They are looking at you. What will you say?",
  "mHonesty": "Do people believe your word? Below 60 at the end, the “Honest path” will not open.",
  "mTrust": "Do people follow you? With 60 in the last scene, you can persuade others too.",
  "mWealth": "What will life be like later? The wrong path lowers it by 40.",
  "meters": "What do the three meters decide?",
  "needT": "Trust needed: 60. Yours:",
  "needNo": "They do not trust you yet.",
  "needOk": "They trust you",
  "led_": "Your example showed someone the way",
  "wonT": "They followed you",
  "now": "Now, 2036",
  "decides": "What the meters decided",
  "dH1": "People believed your word. Honesty was high enough for the “Honest path”.",
  "dH0": "Honesty was too low for the “Honest path”.",
  "dH2": "Honesty was high enough. But a wrong decision closed the “Honest path”.",
  "dT1": "People trust you.",
  "dT0": "Trust was below 60 at the last decision. You could not persuade anyone.",
  "dT2": "People trusted you. But you never asked anyone to join you.",
  "influence": "Your influence",
  "comic": "Read the comic",
  "comicHint": "Read the story as a comic. To see another path, choose an ending.",
  "comicPick": "Which story will you read?",
  "comicMine": "Read my path as a comic",
  "page": "Page #",
  "comicEnd": "Choose an ending:",
  "top": "Back to top",
  "play1": "Play this story",
  "verdict_": "The cost of the wrong path"
 },
 "outcome": {
  "clean": "Honest path",
  "closed": "Case closed",
  "turn": "Turnaround",
  "scar": "A mark remains",
  "fall": "Wrong path"
 },
 "why": {
  "clean": "At the turning point, you chose the truth. No one blames you.",
  "closed": "For you, this case is closed. No one blames you. But it was others who told the truth.",
  "turn": "There was a mistake. But in the end, the truth was told.",
  "scar": "The moments of silence left a mark.",
  "fall": "The truth was never told. The wrong decision was never put right."
 },
 "prologue": {
  "0": {
   "t": "2036. December. The archive room. Six folders lie on the table."
  },
  "1": {
   "who": "Investigator",
   "t": "None of these people thought they would become a criminal."
  },
  "2": {
   "who": "Investigator",
   "t": "It all began with a small decision. Now you will be in their place."
  }
 },
 "stories": {
  "0": {
   "title": "The Grant",
   "hero": "Sanzhar, 19, student",
   "teaser": "A grant place has opened up. And someone has named its price.",
   "nodes": {
    "1": {
     "year": "October 2026",
     "place": "College corridor",
     "lines": {
      "0": {
       "t": "Sanzhar pays for his studies. One grant place has opened up in his group."
      },
      "1": {
       "who": "Yerlan",
       "t": "The head of department wants a hundred thousand. Pay, and the place is yours."
      },
      "2": {
       "who": "Sanzhar",
       "t": "A hundred thousand? But grants go by score."
      },
      "3": {
       "who": "Yerlan",
       "t": "Send twenty thousand first. You can pay the rest later."
      }
     },
     "look": {
      "0": {
       "name": "Poster",
       "t": "“Report corruption: 1424.” Someone has scribbled on the edge: “Who would ever call?”"
      },
      "1": {
       "name": "Grade ranking",
       "t": "Dana is first. Sanzhar is third."
      }
     },
     "acts": {
      "0": {
       "t": "Send Yerlan 20,000",
       "r": "The money was gone in a second. In that same second, the receipt was saved.",
       "so": "The receipt for twenty thousand is in the case file. Your name is on it.",
       "say": "All right. I’ll send twenty thousand now.",
       "rw": "Yerlan",
       "re": "Good choice. Don’t tell anyone."
      },
      "1": {
       "t": "Reply: “I’ll think about it”",
       "r": "Sanzhar did not say no. Yerlan took it as a yes.",
       "so": "Your “I’ll think about it” was found on Yerlan’s phone. He had already added you to his list.",
       "say": "I’ll think about it. I’ll text you later.",
       "rw": "Yerlan",
       "re": "Don’t think too long. There’s only one place."
      },
      "2": {
       "t": "File an official application",
       "r": "The application is registered. Now the place must be awarded by the rules.",
       "so": "Your registered application later became one of the key pieces of evidence.",
       "say": "No. I’ll apply to the academic office.",
       "rw": "Yerlan",
       "re": "Who do you think will read it?"
      }
     }
    },
    "2a": {
     "year": "October 2026",
     "place": "Home, kitchen",
     "lines": {
      "0": {
       "t": "The head of department heard about the application that same day."
      },
      "1": {
       "who": "Mother",
       "t": "Son, the head of department called me. He says the application won’t help. Let me take him the money myself."
      },
      "2": {
       "who": "Sanzhar",
       "t": "Mum, what money? Why should we have to pay?"
      },
      "3": {
       "who": "Mother",
       "t": "I’ve saved two months’ pay. Nothing is too much for your studies."
      }
     },
     "look": {
      "0": {
       "name": "Payslip",
       "t": "Two jobs. Together they bring in just over a hundred thousand."
      },
      "1": {
       "name": "Family photo",
       "t": "Sanzhar on his first day at school. His mother is wearing that same old coat."
      }
     },
     "acts": {
      "0": {
       "t": "Stop her and tell the truth",
       "r": "She put the envelope back in the cupboard. The next day Sanzhar went to the academic office himself.",
       "so": "Your mother’s two months’ pay stayed at home. She trusts you more than ever.",
       "say": "Put the money away, Mum. I’m not going to buy this place.",
       "rw": "Mother",
       "re": "Then neither of us will have to hang our heads, son."
      },
      "1": {
       "t": "Let her deliver the envelope",
       "r": "She put the envelope in her bag. Her hands were shaking.",
       "so": "Your mother delivered the envelope. She was the first person the investigator called in.",
       "say": "All right, Mum. Take it to him.",
       "rw": "Mother",
       "re": "As long as you can study, son."
      },
      "2": {
       "t": "Say “It’s up to you” and stay silent",
       "r": "Sanzhar went to his room. In the morning his mother went to the head of department herself.",
       "so": "That night your mother was waiting for your answer. She has not asked for your advice since.",
       "say": "It’s up to you...",
       "rw": "Mother",
       "re": "Then I’ll go in the morning."
      }
     }
    },
    "2b": {
     "year": "October 2026",
     "place": "College canteen",
     "lines": {
      "0": {
       "who": "Yerlan",
       "t": "The twenty thousand came through. Bring eighty by Friday."
      },
      "1": {
       "who": "Yerlan",
       "t": "I’ve put you on the list. Bring a hundred thousand by Friday."
      },
      "2": {
       "who": "Sanzhar",
       "t": "I don’t have that kind of money."
      },
      "3": {
       "who": "Yerlan",
       "t": "Short of cash? Bring me someone from your group who failed an exam. We fix grades for money too."
      }
     },
     "look": {
      "0": {
       "name": "Yerlan’s notebook",
       "t": "Twelve names. A sum next to each one. The last name is yours."
      }
     },
     "acts": {
      "0": {
       "t": "Borrow money and pay the rest",
       "r": "The screen said “Sent”. Now Sanzhar has a debt as well.",
       "so": "It took you two years to pay back the loan. Every transfer is in the case file.",
       "say": "I borrowed the rest. I’m sending it now.",
       "rw": "Yerlan",
       "re": "Now you’re talking!"
      },
      "1": {
       "t": "Ask for another week",
       "r": "Once again Sanzhar did not say no. Once again the price went up.",
       "so": "In a week the sum grew, and you still had not said no.",
       "say": "I need one more week.",
       "rw": "Yerlan",
       "re": "A week costs another ten thousand."
      },
      "2": {
       "t": "Demand to be taken off the list",
       "r": "Yerlan crossed one line off the list. Sanzhar could breathe again.",
       "so": "You turned back in time. Of the twelve people on the list, you were the first to refuse.",
       "say": "Cross my name out. I don’t want a place bought with money.",
       "rw": "Yerlan",
       "re": "You’ll regret this."
      }
     }
    },
    "2m": {
     "year": "November 2026",
     "place": "Empty classroom",
     "look": {
      "0": {
       "name": "Timur’s test paper",
       "t": "Maths: 41 points. Nine short of a pass. He has passed everything else."
      }
     },
     "lines": {
      "0": {
       "t": "Classes are over. Sanzhar’s classmate Timur is alone in the empty room."
      },
      "1": {
       "who": "Sanzhar",
       "t": "Timur, why aren’t you going home?"
      },
      "2": {
       "who": "Timur",
       "t": "I’ve failed maths twice. Monday is my last chance. If I fail, I’m out."
      },
      "3": {
       "t": "Timur has said nothing about money. Now it is Sanzhar’s turn to speak."
      }
     },
     "acts": {
      "0": {
       "t": "Suggest buying the grade",
       "say": "There’s an easy way. Pay Yerlan and you’ll get your grade.",
       "rw": "Timur",
       "re": "I never thought of that... If you say so, all right.",
       "r": "Timur sold his phone and gave Yerlan forty thousand.",
       "so": "Bribery had never crossed Timur’s mind. You were the one who led him there."
      },
      "1": {
       "t": "Wish him luck and leave",
       "say": "Well, good luck.",
       "rw": "Timur",
       "re": "Thanks...",
       "r": "Timur closed his book. No one helped him today.",
       "so": "You saw Timur struggling, but you did not stay."
      },
      "2": {
       "t": "Study with Timur",
       "say": "Let’s sit down together this weekend. I’ll explain it all from the start.",
       "rw": "Timur",
       "re": "Really? Then let’s start right now!",
       "r": "They spent two days in the library. Timur passed the exam on his own.",
       "so": "Timur trusted you and chose the honest way. He passed the exam by his own effort."
      }
     }
    },
    "3a": {
     "year": "November 2026",
     "place": "Academic office",
     "lines": {
      "0": {
       "t": "Sanzhar has come to the academic office to ask about his application."
      },
      "1": {
       "t": "Now Sanzhar has come to ask for the place by the rules."
      },
      "2": {
       "who": "Clerk",
       "t": "No such application was registered. Don’t bother writing another one."
      },
      "3": {
       "who": "Clerk",
       "t": "Applications are closed. There isn’t even a free line in the register."
      },
      "4": {
       "who": "Sanzhar",
       "t": "But I handed it in myself."
      },
      "5": {
       "who": "Sanzhar",
       "t": "But the notice says the deadline is tomorrow."
      },
      "6": {
       "who": "Clerk",
       "t": "Of course, things can be settled quickly. You know what I mean."
      }
     },
     "look": {
      "0": {
       "name": "Register",
       "t": "One October page has been torn out. A scrap of it is still hanging on."
      }
     },
     "acts": {
      "0": {
       "t": "Photograph the torn page",
       "r": "The clerk was too slow to close the register. The photo stayed on the phone.",
       "so": "The photo of the torn page proved that applications had been destroyed on purpose.",
       "say": "Why is this page torn out? I’m taking a photo.",
       "rw": "Clerk",
       "re": "Put that phone away!"
      },
      "1": {
       "t": "Give up the place and leave",
       "r": "Sanzhar closed the door. He stopped fighting for the place.",
       "so": "You did not pay, but you did not mention the torn page either. Two more students’ applications vanished the same way.",
       "say": "Forget it. I’ll keep paying for my studies.",
       "rw": "Clerk",
       "re": "As you wish."
      },
      "2": {
       "t": "Give the clerk money as a “thank-you”",
       "r": "The money slipped between the pages of the register. Sanzhar’s name rose to the top of the list.",
       "so": "The money in the register was found during a search. The clerk immediately said who had given it.",
       "say": "This is for you. Thank you.",
       "rw": "Clerk",
       "re": "Now we understand each other."
      }
     }
    },
    "3b": {
     "year": "December 2026",
     "place": "Head of department’s office",
     "lines": {
      "0": {
       "who": "Head of department",
       "t": "Close the door. This conversation stays in this room."
      },
      "1": {
       "who": "Sanzhar",
       "t": "I only wanted to ask about the place."
      },
      "2": {
       "who": "Head of department",
       "t": "I got what your mother brought. But Dana’s score is higher. I need another fifty thousand."
      },
      "3": {
       "who": "Head of department",
       "t": "Yerlan told me about you. Dana’s score is higher, so the price has gone up."
      }
     },
     "look": {
      "0": {
       "name": "Committee minutes",
       "t": "Dated tomorrow. But the line for the winner’s name is blank."
      }
     },
     "acts": {
      "0": {
       "t": "Put the envelope of money on the desk",
       "r": "He put the envelope in his drawer. At that moment the door opened and investigators walked in.",
       "so": "The banknote numbers had been recorded in advance. The video also shows the envelope leaving your hand.",
       "say": "Here, it’s all there.",
       "rw": "Head of department",
       "re": "The order comes out tomorrow."
      },
      "1": {
       "t": "Leave without a word",
       "r": "Sanzhar closed the door. The head of department watched him go in silence.",
       "so": "You told no one about him. That same week, three more students walked into that office.",
       "say": "I’ll go.",
       "rw": "Head of department",
       "re": "We never had this conversation."
      },
      "2": {
       "t": "Report it to 1424",
       "r": "Sanzhar told everything from the start. His report was registered.",
       "so": "The office was searched after your call.",
       "say": "Hello, is this 1424? I want to tell you what happened.",
       "rw": "Operator",
       "re": "I’m listening. Take your time, start from the beginning."
      }
     }
    },
    "4a": {
     "year": "December 2026",
     "place": "Bus stop, evening",
     "lines": {
      "0": {
       "who": "Yerlan",
       "t": "You’re getting in everyone’s way. And your mother mops floors at this very college, doesn’t she?"
      },
      "1": {
       "who": "Sanzhar",
       "t": "Leave my mother out of this!"
      },
      "2": {
       "who": "Yerlan",
       "t": "Take back everything you said. Or tomorrow she’ll be out of a job."
      }
     },
     "look": {
      "0": {
       "name": "Dana’s message",
       "t": "“They called me asking for money too. So I’m not the only one?”"
      }
     },
     "acts": {
      "0": {
       "t": "Go to the investigator with Dana",
       "r": "The two witnesses told the same story. Now they will be hard to silence.",
       "so": "Because you and Dana spoke up together, the threats failed. Your mother kept her job.",
       "say": "Dana and I are going to the investigator together.",
       "rw": "Yerlan",
       "re": "Who’s going to believe you?"
      },
      "1": {
       "t": "Back down for your mother’s sake",
       "r": "Sanzhar went home. His mother never found out.",
       "so": "You took back your words. The inquiry was delayed by two months, but Dana and other students told the truth.",
       "say": "Leave my mother alone. I’m staying out of this from now on.",
       "rw": "Yerlan",
       "re": "Now that’s smart."
      },
      "2": {
       "t": "Pay Yerlan to make it go away",
       "r": "The money was gone. Yerlan calmed down at once.",
       "so": "The money paid for silence is in the file too. It made your guilt heavier.",
       "say": "How much? Let this be the end of it.",
       "rw": "Yerlan",
       "re": "That’s how you should have started."
      }
     }
    },
    "4b": {
     "year": "December 2026",
     "place": "College corridor",
     "lines": {
      "0": {
       "t": "The order is out. Sanzhar is at the top of the list."
      },
      "1": {
       "who": "Dana",
       "t": "Congratulations. But my score was higher."
      },
      "2": {
       "who": "Sanzhar",
       "t": "Thanks. But..."
      },
      "3": {
       "who": "Dana",
       "t": "I’ll probably have to drop out now. Tell me, how did this happen?"
      }
     },
     "look": {
      "0": {
       "name": "Grant order",
       "t": "Dana: 94 points. Sanzhar: 87 points. The grant went to Sanzhar."
      }
     },
     "acts": {
      "0": {
       "t": "Tell the truth and give up the place",
       "r": "Sanzhar gave up the place in writing. Dana put her papers back in her bag.",
       "so": "Once you stepped aside, the order was void. Dana stayed in college.",
       "say": "This place is yours. I didn’t get it honestly.",
       "rw": "Dana",
       "re": "Could you tell the investigator that too?"
      },
      "1": {
       "t": "Turn away in silence",
       "r": "Dana was left alone in the corridor, her papers in her hands.",
       "so": "Dana missed two weeks of classes. She wrote to ask why you had said nothing.",
       "say": "I can’t look her in the eye.",
       "rw": "Dana",
       "re": "Sanzhar? Why won’t you say anything?"
      },
      "2": {
       "t": "Say “You were badly prepared”",
       "r": "Dana believed it. She went to withdraw her papers.",
       "so": "Dana believed you and withdrew her papers. It was the investigator who called her back to college.",
       "say": "You were badly prepared. That’s all.",
       "rw": "Dana",
       "re": "Is that so?.."
      }
     }
    },
    "5a": {
     "year": "January 2027",
     "place": "Investigator’s office",
     "lines": {
      "0": {
       "who": "Investigator",
       "t": "The head of department denies everything. I need a witness statement."
      },
      "1": {
       "who": "Sanzhar",
       "t": "I understand why you called me in."
      },
      "2": {
       "who": "Investigator",
       "t": "It seems you made a mistake here too. Will you tell me about that as well?"
      }
     },
     "look": {
      "0": {
       "name": "Photo from the arrest",
       "t": "Eleven envelopes are lying in his drawer."
      }
     },
     "acts": {
      "0": {
       "t": "Write it all down, hiding nothing",
       "r": "Sanzhar filled two pages. He did not cross out a single word.",
       "so": "Your written statement helped recover the money of eleven families.",
       "say": "I’ll write it all down. I won’t hide anything.",
       "rw": "Investigator",
       "re": "Take your time. Every word matters."
      },
      "1": {
       "t": "Say “I don’t remember much”",
       "r": "The investigator took the paper back. A blank sheet stayed in the file.",
       "so": "Because you said nothing, two people escaped justice.",
       "say": "I don’t remember much...",
       "rw": "Investigator",
       "re": "If you remember, come back."
      },
      "2": {
       "t": "Persuade Yerlan to tell the truth too",
       "say": "Yerlan, come and tell them too. You won’t be alone.",
       "rw": "Investigator",
       "re": "If he comes, I’ll listen. It’s better for him to tell it himself.",
       "r": "An hour later Yerlan came. He handed over the notebook of names himself.",
       "so": "Yerlan believed you. Together, your statements fully proved the guilt of the head of department.",
       "won": "Yerlan also came forward and confessed everything. It was Sanzhar who persuaded him."
      }
     }
    },
    "5b": {
     "year": "January 2027",
     "place": "Bus stop, night",
     "lines": {
      "0": {
       "who": "Yerlan",
       "t": "They’ve arrested the head of department. Wipe your phone."
      },
      "1": {
       "who": "Sanzhar",
       "t": "Arrested?! What happens now?"
      },
      "2": {
       "who": "Yerlan",
       "t": "If they ask, say you know nothing. We all tell the same story."
      }
     },
     "look": {
      "0": {
       "name": "Chat with Yerlan",
       "t": "Thirty-four messages. The first: “Want a place?”"
      }
     },
     "acts": {
      "0": {
       "t": "Delete the chat and agree to lie",
       "r": "The screen was empty. But everything was still on Yerlan’s phone.",
       "so": "The deleted chat was found on Yerlan’s phone. Now no one believes a word you say.",
       "say": "Fine. I’ll say I know nothing.",
       "rw": "Yerlan",
       "re": "Good. We all tell the same story."
      },
      "1": {
       "t": "Switch off the phone and wait",
       "r": "A week later there was a knock at the door.",
       "so": "Not one day of waiting worked in your favour.",
       "say": "I’ll switch the phone off. Maybe it will blow over.",
       "rw": "Yerlan",
       "re": "Sanzhar! Are you listening?"
      },
      "2": {
       "t": "Call 1424 and confess everything",
       "r": "Sanzhar confessed everything. The voice on the line did not rush him.",
       "so": "You came forward before the investigator came to you. That call changed everything.",
       "say": "My name is Sanzhar. I’m guilty too.",
       "rw": "Operator",
       "re": "You did the right thing by calling. I’m listening."
      },
      "3": {
       "t": "Persuade Yerlan to confess together",
       "say": "No more running, Yerlan. Tomorrow we’ll go together and tell them.",
       "rw": "Yerlan",
       "re": "If you go, I’ll go.",
       "r": "In the morning they went to the investigator together. Yerlan brought his notebook too.",
       "so": "Yerlan believed you. Together, your statements fully proved the guilt of the head of department.",
       "won": "Yerlan also came forward and confessed everything. It was Sanzhar who persuaded him."
      }
     }
    }
   },
   "ends": {
    "clean": {
     "title": "A Place of My Own",
     "role": "Witness",
     "lines": {
      "0": {
       "t": "The committee met again. The place was awarded on merit. This time the grant went to Dana."
      },
      "1": {
       "t": "The next semester another place opened up. Sanzhar got it."
      },
      "2": {
       "who": "Mother",
       "t": "Son, you earned this honestly. That makes the joy different."
      },
      "3": {
       "who": "Sanzhar",
       "t": "It took longer, but I did it myself, Mum."
      }
     }
    },
    "closed": {
     "title": "Evening Shift",
     "role": "Student",
     "lines": {
      "0": {
       "t": "Sanzhar stayed a fee-paying student. He worked evenings and paid for his studies himself."
      },
      "1": {
       "t": "In spring the head of department was arrested. Dana and other students had exposed him."
      },
      "2": {
       "who": "Mother",
       "t": "You’re paying your own way, son. That’s enough for me."
      },
      "3": {
       "who": "Sanzhar",
       "t": "Yes, Mum. But I should have spoken up too."
      }
     }
    },
    "turn": {
     "title": "Two Pages of Truth",
     "role": "Witness",
     "lines": {
      "0": {
       "t": "Sanzhar told them about his own mistake. In court he was a witness, not a defendant."
      },
      "1": {
       "t": "The grant went to Dana. Sanzhar took an evening job and paid for his studies himself."
      },
      "2": {
       "who": "Mother",
       "t": "You made a mistake, son. But you didn’t hide it. That’s what matters to me."
      },
      "3": {
       "who": "Sanzhar",
       "t": "Now I can live without shame, Mum."
      }
     }
    },
    "scar": {
     "title": "A Written Explanation",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "The head of department was convicted. Sanzhar was called in several times to explain himself."
      },
      "1": {
       "who": "Investigator",
       "t": "You knew a great deal. Why didn’t you say so at once?"
      },
      "2": {
       "who": "Sanzhar",
       "t": "I was afraid. Now I regret it."
      }
     }
    },
    "fall": {
     "title": "A Hundred Thousand",
     "role": "Defendant",
     "lines": {
      "0": {
       "t": "Sanzhar was detained in the head of department’s office. The case went to court."
      },
      "1": {
       "t": "Investigators traced the money. The case went to court."
      },
      "2": {
       "t": "Sanzhar missed his graduation. Instead of a grant, he got a court sentence."
      },
      "3": {
       "who": "Mother",
       "t": "All I wanted was for you to study, son..."
      },
      "4": {
       "who": "Sanzhar",
       "t": "I’m sorry, Mum."
      }
     }
    }
   },
   "lead": {
    "who": "Timur",
    "good": "Timur graduated. Now he explains maths to younger students himself.",
    "grey": "Timur failed the exam and left college. He got back in only a year later.",
    "bad": "Timur’s bought grade was cancelled. He was expelled. It was Sanzhar who had shown him that way."
   },
   "future": {
    "high": "Sanzhar got his diploma on time and became an engineer. His teachers recommended him for the job.",
    "mid": "Sanzhar got his diploma a year late. He now works at a small company.",
    "low": "Sanzhar got his diploma three years late. Employers still ask him about that case."
   }
  },
  "1": {
   "title": "The Inspection",
   "hero": "Dana, 24, academic coordinator",
   "teaser": "The inspection found twelve violations. Instead of fixing them, the director is collecting money.",
   "nodes": {
    "1": {
     "year": "March 2031",
     "place": "College reception",
     "lines": {
      "0": {
       "t": "An inspector has come to the college. He found twelve violations: unsigned registers, outdated timetables, expired fire extinguishers."
      },
      "1": {
       "who": "Director",
       "t": "If the report is bad, they’ll ban us from admitting new students."
      },
      "2": {
       "who": "Dana",
       "t": "But all of this can be fixed."
      },
      "3": {
       "who": "Director",
       "t": "Don’t bother. Collect money from the teachers. We pay the inspector, and he leaves the violations out."
      }
     },
     "look": {
      "0": {
       "name": "Inspection sheet",
       "t": "12 violations: 5 unsigned registers, 4 outdated group timetables, 3 expired fire extinguishers. The first nine can be fixed in a week."
      },
      "1": {
       "name": "Box of chocolates",
       "t": "The lid says “Just a thank-you”. The box is far too heavy."
      }
     },
     "acts": {
      "0": {
       "t": "Propose a plan to fix the violations",
       "r": "The director pushed the plan aside unread. But it was already on record.",
       "so": "Thanks to your plan, nine violations were fixed within a week.",
       "say": "We’ll fix the registers and timetables in a week and replace the extinguishers in a month. Here’s the plan.",
       "rw": "Director",
       "re": "Do you think you’re smarter than me?"
      },
      "1": {
       "t": "Ask for someone else to collect the money",
       "r": "The job went to a young employee. Dana lowered her eyes.",
       "so": "A young employee collected the money in your place. She told the investigators everything: you knew.",
       "say": "Please give this to someone else.",
       "rw": "Director",
       "re": "Fine. But forget we ever spoke."
      },
      "2": {
       "t": "Collect money from the teachers",
       "r": "The envelope grew thicker and thicker. No one asked anything.",
       "so": "Fourteen teachers gave you money. All fourteen named you to the investigator.",
       "say": "All right. I’ll talk to the teachers myself.",
       "rw": "Director",
       "re": "Now there’s someone I can rely on."
      }
     }
    },
    "2a": {
     "year": "March 2031",
     "place": "College corridor",
     "lines": {
      "0": {
       "who": "Teacher",
       "t": "The director ignored your plan and started collecting the money himself. Ten thousand from each of us."
      },
      "1": {
       "who": "Teacher",
       "t": "That young girl is collecting ten thousand from each of us. She cries while she does it."
      },
      "2": {
       "who": "Dana",
       "t": "Will you pay too?"
      },
      "3": {
       "who": "Teacher",
       "t": "My pay is small as it is. If I refuse, they’ll cut my hours."
      }
     },
     "look": {
      "0": {
       "name": "Collection list",
       "t": "Fourteen names. Three are marked “shameless, won’t pay”."
      }
     },
     "acts": {
      "0": {
       "t": "Photograph the list and object",
       "r": "Dana showed the list to everyone. Four teachers took their money back.",
       "so": "The photo of the list proved who had ordered the collection.",
       "say": "No one is paying anything. I’ve photographed the list.",
       "rw": "Teacher",
       "re": "Aren’t you afraid?"
      },
      "1": {
       "t": "Say “I’m staying out of it” and leave",
       "r": "The teacher opened his wallet. There was only ten thousand in it.",
       "so": "That teacher gave up his ten thousand. He lived on borrowed money until the end of the month.",
       "say": "I’m sorry, I’m staying out of it.",
       "rw": "Teacher",
       "re": "Then who will step in?"
      },
      "2": {
       "t": "Talk the teacher into paying",
       "r": "The teacher counted out ten thousand. Dana did not believe her own words.",
       "so": "The teacher you talked into paying was the first to speak in court.",
       "say": "Just this once. It’ll be easier for everyone.",
       "rw": "Teacher",
       "re": "You too, Dana?"
      }
     }
    },
    "2b": {
     "year": "March 2031",
     "place": "Director’s office",
     "lines": {
      "0": {
       "who": "Director",
       "t": "Well done! A hundred and forty thousand. It’s all here."
      },
      "1": {
       "who": "Dana",
       "t": "The teachers weren’t happy."
      },
      "2": {
       "who": "Director",
       "t": "Here’s thirty thousand for your trouble. Take the rest to the restaurant tomorrow."
      }
     },
     "look": {
      "0": {
       "name": "Opened box",
       "t": "No chocolates. There is a space for an envelope at the bottom."
      },
      "1": {
       "name": "Correction plan",
       "t": "A plan begun in Dana’s handwriting. Two hours would be enough to finish it."
      }
     },
     "acts": {
      "0": {
       "t": "Take your share and agree",
       "r": "The thirty thousand went into her bag. The bag suddenly felt heavy.",
       "so": "The moment you took the thirty thousand, you became part of it.",
       "say": "Thank you. I’ll take it tomorrow.",
       "rw": "Director",
       "re": "This is how we work here."
      },
      "1": {
       "t": "Refuse, but tell no one",
       "r": "The director put the envelope in his drawer. Dana told no one.",
       "so": "You refused, but fourteen people’s money stayed in the director’s drawer.",
       "say": "I won’t take it. Find someone else.",
       "rw": "Director",
       "re": "Fine. But not a word to anyone."
      },
      "2": {
       "t": "Give the money back to the teachers",
       "r": "Dana knocked on fourteen doors. She apologised to each teacher.",
       "so": "Fourteen teachers confirmed to the investigators that they had got their money back.",
       "say": "I’m giving this money back to the teachers.",
       "rw": "Director",
       "re": "Do you realise what you’re doing?"
      }
     }
    },
    "2m": {
     "year": "March 2031",
     "place": "Ground-floor corridor",
     "look": {
      "0": {
       "name": "Fire extinguisher",
       "t": "Expired last year. Empty inside. All three on the wall are the same."
      }
     },
     "lines": {
      "0": {
       "t": "Dana has checked the three expired extinguishers. Beside her stands Aigerim, a new employee."
      },
      "1": {
       "who": "Aigerim",
       "t": "Dana, they made me collect the money. Now they’ve given me this too. What should I do?"
      },
      "2": {
       "who": "Aigerim",
       "t": "Dana, they’ve given me this job. I’ve never done it before. What should I do?"
      },
      "3": {
       "who": "Dana",
       "t": "All three have expired."
      },
      "4": {
       "who": "Aigerim",
       "t": "I’ll do whatever you say."
      }
     },
     "acts": {
      "0": {
       "t": "Order new ones together",
       "say": "We’ll order new ones. I’ll show you how to fill in the paperwork.",
       "rw": "Aigerim",
       "re": "No one ever taught me this. Thank you!",
       "r": "They filled in the order together. Aigerim kept a copy for herself.",
       "so": "Aigerim learned from you how to keep honest records."
      },
      "1": {
       "t": "Suggest sticking new dates on the old ones",
       "say": "Print a new date and stick it over the old one.",
       "rw": "Aigerim",
       "re": "Is that right, Dana? All right, if you say so...",
       "r": "Aigerim put false dates on all three. They are still empty inside.",
       "so": "No one told you to do this; it was your idea. But it was Aigerim who did it."
      },
      "2": {
       "t": "Say “Sort it out yourself” and leave",
       "say": "Sort it out yourself. I don’t have time.",
       "rw": "Aigerim",
       "re": "All right, Dana... But I don’t know how.",
       "r": "Aigerim stacked the extinguishers in a corner. Nothing changed.",
       "so": "Aigerim was waiting for your advice. Afraid of making a mistake, she told no one."
      }
     }
    },
    "3a": {
     "year": "March 2031",
     "place": "Academic office",
     "lines": {
      "0": {
       "who": "Inspector",
       "t": "I’ve seen your plan. Nicely written. But I write the report."
      },
      "1": {
       "who": "Inspector",
       "t": "Even if you fix all twelve violations, I’m the one who writes the report."
      },
      "2": {
       "who": "Dana",
       "t": "Shouldn’t the report be based on the documents?"
      },
      "3": {
       "who": "Inspector",
       "t": "Tell your director not to come to dinner empty-handed tomorrow."
      }
     },
     "look": {
      "0": {
       "name": "The inspector’s watch",
       "t": "It costs two years of Dana’s salary."
      }
     },
     "acts": {
      "0": {
       "t": "Report this conversation in writing",
       "r": "The letter went to the higher authority. Dana kept its registration number.",
       "so": "Your registered letter made it impossible for the inspector to deny his words.",
       "say": "I’ll report this conversation to the authorities in writing.",
       "rw": "Inspector",
       "re": "You’ll be wasting your time."
      },
      "1": {
       "t": "Just pass his words on to the director",
       "r": "“I only passed on a message,” thought Dana.",
       "so": "After your “message”, the director went to the meeting himself. The message was still on the phone.",
       "say": "All right, I’ll tell him.",
       "rw": "Inspector",
       "re": "Excellent."
      },
      "2": {
       "t": "Ask “How much?”",
       "r": "The inspector traced a number on the desk with his finger.",
       "so": "Your question “How much?” is on the recording. You were the one who opened the deal.",
       "say": "How much?",
       "rw": "Inspector",
       "re": "One doesn’t say such things out loud."
      }
     }
    },
    "3b": {
     "year": "March 2031",
     "place": "Restaurant",
     "lines": {
      "0": {
       "who": "Inspector",
       "t": "I’m not asking for anything. It’s up to you what the report says."
      },
      "1": {
       "who": "Dana",
       "t": "I don’t understand. What are you talking about?"
      },
      "2": {
       "t": "The director had handed Dana a sealed envelope. A message arrives on her phone: “Did you give it?”"
      }
     },
     "look": {
      "0": {
       "name": "The inspector’s watch",
       "t": "It costs two years of Dana’s salary."
      },
      "1": {
       "name": "The director’s message",
       "t": "“Did you give it?” And below: “Delete this message.”"
      }
     },
     "acts": {
      "0": {
       "t": "Give the inspector the envelope",
       "r": "The envelope slid under a napkin. At that moment two investigators stood up from the next table.",
       "so": "The meeting had been under surveillance. The recording shows your hand passing the envelope.",
       "say": "This is from the director.",
       "rw": "Inspector",
       "re": "Thank you. The report will be a good one."
      },
      "1": {
       "t": "End the meeting and leave",
       "r": "Dana kept the envelope in her bag. She walked to the door.",
       "so": "The camera also recorded you leaving without handing over the envelope.",
       "say": "Write the report based on the documents. Goodbye.",
       "rw": "Inspector",
       "re": "Mind you don’t regret this tomorrow."
      },
      "2": {
       "t": "Leave the envelope on the table, say nothing",
       "r": "Dana looked out of the window. When she turned back, the envelope was gone.",
       "so": "You did not hand it over, but you did not stop it either. The investigator asked: “How did the envelope get on the table?”",
       "say": "I didn’t give anything. I just put it down.",
       "rw": "Inspector",
       "re": "The food here is rather good."
      }
     }
    },
    "4a": {
     "year": "April 2031",
     "place": "Director’s office",
     "lines": {
      "0": {
       "who": "Director",
       "t": "You wrote a letter behind my back? You’ve disgraced us!"
      },
      "1": {
       "who": "Director",
       "t": "You ruined that meeting. Now the report will be bad!"
      },
      "2": {
       "who": "Dana",
       "t": "I think I did the right thing."
      },
      "3": {
       "who": "Director",
       "t": "Sign this and resign. Or I’ll put all the blame on you."
      }
     },
     "look": {
      "0": {
       "name": "Ready-made resignation",
       "t": "“I am resigning of my own free will.” Only the signature is missing."
      }
     },
     "acts": {
      "0": {
       "t": "Refuse to sign and report the pressure",
       "r": "Dana did not sign. She reported the pressure in writing as well.",
       "so": "They could not dismiss you. The director’s pressure was added to the case.",
       "say": "I’ve broken no rules. So I’m not leaving.",
       "rw": "Director",
       "re": "Who’s going to believe you?"
      },
      "1": {
       "t": "Sign and resign",
       "r": "Dana signed and packed her things in a box. She left the college that same day.",
       "so": "After you left, the director spent two weeks hiding documents. But he could not hide them all.",
       "say": "I won’t work in a place like this. Where do I sign?",
       "rw": "Director",
       "re": "Right here."
      },
      "2": {
       "t": "Ask for a promotion in return for silence",
       "r": "They shook hands. The resignation letter was torn up.",
       "so": "You traded your silence for a promotion. The director himself told the investigators.",
       "say": "I’ll keep quiet. But I want a good position.",
       "rw": "Director",
       "re": "Now we understand each other."
      }
     }
    },
    "4b": {
     "year": "April 2031",
     "place": "Director’s office",
     "lines": {
      "0": {
       "who": "Director",
       "t": "A perfect report! Not a single violation."
      },
      "1": {
       "who": "Dana",
       "t": "So where did the twelve violations go?"
      },
      "2": {
       "who": "Director",
       "t": "I’m making you my deputy. From now on you’ll collect this kind of “thank-you” every quarter."
      }
     },
     "look": {
      "0": {
       "name": "Inspection report",
       "t": "“No violations found.” All twelve are still there."
      }
     },
     "acts": {
      "0": {
       "t": "Accept the post and agree",
       "r": "A plate with Dana’s name went up on the door.",
       "so": "Your new post lasted just one month. The appointment order became evidence.",
       "say": "Thank you. I won’t let you down.",
       "rw": "Director",
       "re": "Your office is ready."
      },
      "1": {
       "t": "Refuse and report everything",
       "r": "Dana called 1424. She told them who had paid whom.",
       "so": "After your report, the false inspection document was declared void.",
       "say": "I don’t want this post. I’m going to tell the truth.",
       "rw": "Director",
       "re": "You’ll ruin yourself too!"
      },
      "2": {
       "t": "Turn down the post, but stay silent",
       "r": "Dana went home. She said nothing to anyone.",
       "so": "You knew the report was false but said nothing. The teachers were made to pay a second time.",
       "say": "I’ll think about it.",
       "rw": "Director",
       "re": "Think. But keep quiet."
      }
     }
    },
    "5a": {
     "year": "May 2031",
     "place": "Investigator’s office",
     "lines": {
      "0": {
       "who": "Investigator",
       "t": "The director says you collected the money. Can you prove otherwise?"
      },
      "1": {
       "who": "Dana",
       "t": "Is that what he said?"
      },
      "2": {
       "who": "Investigator",
       "t": "Some of the fourteen teachers did in fact name you."
      },
      "3": {
       "who": "Investigator",
       "t": "The teachers did not name you. But I need proof."
      }
     },
     "look": {
      "0": {
       "name": "Flash drive",
       "t": "A copy of all the records. The director does not know about it."
      }
     },
     "acts": {
      "0": {
       "t": "Hand over every record and tell everything",
       "r": "Dana put the flash drive on the desk. The investigator logged every record separately.",
       "so": "Your records proved the guilt of both the inspector and the director.",
       "say": "Everything I know is here.",
       "rw": "Investigator",
       "re": "It has both the dates and the sums."
      },
      "1": {
       "t": "Say “I’m not involved” and hide the drive",
       "r": "The investigator wrote one sentence and put down his pen.",
       "so": "You did not mention the drive. The investigator found the records himself three months later.",
       "say": "I have nothing to do with this.",
       "rw": "Investigator",
       "re": "Very well. Let’s put that down."
      },
      "2": {
       "t": "Ask the teachers to testify together",
       "say": "The teachers are waiting outside. They want to speak too.",
       "rw": "Investigator",
       "re": "I’ll hear everyone in turn.",
       "r": "All fourteen teachers gave evidence. Not one of them was afraid.",
       "so": "They came because they trusted you. It is easy to scare one person, hard to scare fourteen.",
       "won": "Fourteen teachers spoke in court together. It was Dana who had brought them."
      }
     }
    },
    "5b": {
     "year": "May 2031",
     "place": "The office at night",
     "lines": {
      "0": {
       "who": "Director",
       "t": "There’s an investigation. Wipe the records on the computer. If they ask, you don’t know anything."
      },
      "1": {
       "who": "Dana",
       "t": "But all the accounts are there."
      },
      "2": {
       "t": "A short question on the screen: “Delete file?”"
      }
     },
     "look": {
      "0": {
       "name": "Flash drive",
       "t": "A copy of all the records. The director does not know about it."
      }
     },
     "acts": {
      "0": {
       "t": "Answer “I don’t know”",
       "r": "The investigator wrote just three words in the record: “Does not know.”",
       "so": "Your “I don’t know” stayed on record. Later you admitted yourself that it was a lie.",
       "say": "I don’t know anything.",
       "rw": "Director",
       "re": "Good. Say exactly that."
      },
      "1": {
       "t": "Delete the records",
       "r": "The screen was clean. Dana’s conscience was not.",
       "so": "The deleted records were restored from the server. It also shows who deleted them.",
       "say": "I’ve deleted them. Nothing’s left.",
       "rw": "Director",
       "re": "Well done. Now we can relax."
      },
      "2": {
       "t": "Give the records to the investigator",
       "r": "Dana gave the drive to the investigator. Every file had a date and a sum.",
       "so": "You handed over evidence against yourself too. The court took that into account.",
       "say": "No. This goes to the investigator. Some of the guilt here is mine.",
       "rw": "Director",
       "re": "Dana! Give me back that drive!"
      },
      "3": {
       "t": "Persuade the director to confess",
       "say": "I won’t delete them. Let’s go together. If you tell them yourself, it’ll be easier for you too.",
       "rw": "Director",
       "re": "I’m tired of running too... All right, let’s go.",
       "r": "In the morning they went to the investigator together, with the flash drive.",
       "so": "The director trusted you. He told everything himself, and the investigation was over in a week.",
       "won": "The director confessed of his own accord. It was Dana who persuaded him."
      }
     }
    }
   },
   "ends": {
    "clean": {
     "title": "A Clean Report",
     "role": "Witness",
     "lines": {
      "0": {
       "t": "A new commission rechecked the documents. Three violations remained and were fixed within a month."
      },
      "1": {
       "t": "The director and the inspector were held to account. Dana became deputy head of academic affairs."
      },
      "2": {
       "who": "Teacher",
       "t": "Thank you, Dana. No one collects money from us any more."
      },
      "3": {
       "who": "Dana",
       "t": "That money was yours from the very start."
      }
     }
    },
    "closed": {
     "title": "Another Door",
     "role": "Academic coordinator",
     "lines": {
      "0": {
       "t": "Dana took a job at another college. No one accused her of anything."
      },
      "1": {
       "t": "Her letter about the inspector’s words was still on file. The investigation began with it."
      },
      "2": {
       "t": "The investigation took six months. Other witnesses proved the director’s guilt."
      },
      "3": {
       "who": "Teacher",
       "t": "Dana, the director’s been arrested. We got our money back."
      },
      "4": {
       "who": "Dana",
       "t": "I’m glad. No one asks me for that kind of thing here."
      }
     }
    },
    "turn": {
     "title": "Fourteen Doors",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "The court took into account that Dana told the truth herself. She paid a fine and left her post."
      },
      "1": {
       "t": "Dana apologised to each of the fourteen teachers."
      },
      "2": {
       "t": "Dana apologised to her colleagues for asking “How much?”"
      },
      "3": {
       "t": "Dana apologised to her colleagues for trading her silence for a promotion."
      },
      "4": {
       "t": "Dana apologised to Aigerim for telling her to put on the false dates."
      },
      "5": {
       "who": "Teacher",
       "t": "It must have been hard to admit. I understand you."
      },
      "6": {
       "who": "Dana",
       "t": "I’ll never say “just this once” again."
      }
     }
    },
    "scar": {
     "title": "The Silent Witness",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "Dana left her job. But the investigator still asked her about the money."
      },
      "1": {
       "t": "Dana left her job. But the investigator still asked her about the fake labels."
      },
      "2": {
       "t": "Dana was not charged. But she is no longer trusted with money or documents."
      },
      "3": {
       "who": "Teacher",
       "t": "You knew, Dana. Why didn’t you say so at once?"
      },
      "4": {
       "who": "Dana",
       "t": "I was afraid too. But that’s no excuse."
      }
     }
    },
    "fall": {
     "title": "The Go-Between",
     "role": "Defendant",
     "lines": {
      "0": {
       "t": "In court the director said: “It was all Dana’s doing.”"
      },
      "1": {
       "t": "Dana could not find work in her field. Everywhere she went, they asked about that case."
      },
      "2": {
       "who": "Dana",
       "t": "I only did what I was told..."
      }
     }
    }
   },
   "lead": {
    "who": "Aigerim",
    "good": "Aigerim now checks all the college’s paperwork herself. No false date gets past her.",
    "grey": "Aigerim left after a year. No one had ever taught her anything.",
    "bad": "Aigerim lost her job over the fake labels. “Dana told me to,” she said."
   },
   "future": {
    "high": "Dana now runs a small college. The teachers put her name forward.",
    "mid": "Dana still works as a coordinator. Her career has hardly moved.",
    "low": "Dana could not return to education. She now keeps the books in a shop."
   }
  },
  "2": {
   "title": "Paper Students",
   "hero": "Aidos, 26, registrar",
   "teaser": "Thirty students on the list. Not one in the classroom.",
   "nodes": {
    "1": {
     "year": "September 2032",
     "place": "The office at night",
     "lines": {
      "0": {
       "who": "Founder",
       "t": "Enter these thirty people in the database. They don’t study here."
      },
      "1": {
       "who": "Aidos",
       "t": "If they don’t study here, why enter them?"
      },
      "2": {
       "who": "Founder",
       "t": "Because the state pays for each one. You’ll get a share too."
      }
     },
     "look": {
      "0": {
       "name": "Thirty names",
       "t": "Two of the students were born on 30 February. The list was made in a hurry."
      },
      "1": {
       "name": "Drawing on the wall",
       "t": "Drawn by Aidos’s daughter: “My dad is a teacher.” Aidos is not a teacher, but he never corrected her."
      }
     },
     "acts": {
      "0": {
       "t": "Enter the thirty names",
       "r": "The thirtieth name was in. The database replied: “Saved.”",
       "so": "The database keeps track of who made each entry. All thirty carry your name.",
       "say": "All right. I’ll have them in by morning.",
       "rw": "Founder",
       "re": "Good man. Your share will be waiting."
      },
      "1": {
       "t": "Refuse and put your reasons in writing",
       "r": "Aidos wrote a statement and had it registered. He kept a copy for himself.",
       "so": "Your dated statement proved that you had been against it from the start.",
       "say": "I won’t enter anyone without an order and documents.",
       "rw": "Founder",
       "re": "Who asked you for your reasons?"
      },
      "2": {
       "t": "Give a colleague your password",
       "r": "The colleague worked through the night. Aidos went home early.",
       "so": "Your colleague logged in with your password. So you were the first to be called in.",
       "say": "I’ll give my password to a colleague. Let him enter them.",
       "rw": "Founder",
       "re": "I don’t care who does it. Have it ready by morning."
      }
     }
    },
    "2a": {
     "year": "October 2032",
     "place": "Founder’s office",
     "lines": {
      "0": {
       "who": "Founder",
       "t": "We managed without you. Thirty students are in the database."
      },
      "1": {
       "who": "Aidos",
       "t": "But not one of them has ever come to class."
      },
      "2": {
       "who": "Founder",
       "t": "All you have to do is keep quiet. You’ll get a bonus every month."
      }
     },
     "look": {
      "0": {
       "name": "State payment",
       "t": "A month’s funding for thirty students. Received yesterday."
      }
     },
     "acts": {
      "0": {
       "t": "Print the list and keep it",
       "r": "The printer pushed out a single page. Aidos put it in a folder.",
       "so": "The list you kept exposed later changes in the database.",
       "say": "I need to keep a copy of this list.",
       "rw": "Founder",
       "re": "What are you printing?"
      },
      "1": {
       "t": "Pretend not to hear and get back to work",
       "r": "Aidos went to his room and closed the door.",
       "so": "Your silence was enough for the founder. He brought you the next document with confidence.",
       "say": "I didn’t enter them. So it’s none of my business.",
       "rw": "Founder",
       "re": "That’s right."
      },
      "2": {
       "t": "Take the bonus for staying silent",
       "r": "The envelope says “Bonus”. It does not say what for.",
       "so": "Your monthly “bonus” came out of the stolen money. You had to pay it all back.",
       "say": "All right. I’ll keep quiet.",
       "rw": "Founder",
       "re": "You’ll get it every month."
      }
     }
    },
    "2b": {
     "year": "October 2032",
     "place": "Home, kitchen",
     "lines": {
      "0": {
       "t": "Aidos got his first share. He bought his daughter new paints."
      },
      "1": {
       "who": "Aidos",
       "t": "These are for you, sweetheart. Do you like them?"
      },
      "2": {
       "who": "Daughter",
       "t": "Dad, did they give you this money because you’re a teacher?"
      }
     },
     "look": {
      "0": {
       "name": "New drawing",
       "t": "“Dad teaching his class.” There are thirty children in it."
      },
      "1": {
       "name": "Half-empty envelope",
       "t": "There is ten times as much left as the paints cost."
      }
     },
     "acts": {
      "0": {
       "t": "Return the money and stop",
       "r": "Aidos put the money back in the envelope. In the morning he returned it.",
       "so": "The court treated the return of your first share as a mitigating circumstance.",
       "say": "No, sweetheart. I made a mistake. I’ll put it right tomorrow.",
       "rw": "Daughter",
       "re": "Should I give my paints back, then?"
      },
      "1": {
       "t": "Lie and carry on",
       "r": "That night Aidos made up false addresses for the thirty names.",
       "so": "The false addresses showed that this was no accident.",
       "say": "Yes, sweetheart. It’s for my work.",
       "rw": "Daughter",
       "re": "My dad is the best teacher ever!"
      },
      "2": {
       "t": "Dodge the question and change the subject",
       "r": "She did not ask again. But she did not forget.",
       "so": "Two years later your daughter asked again. By then everyone knew.",
       "say": "Come on, let’s draw something instead.",
       "rw": "Daughter",
       "re": "Okay..."
      }
     }
    },
    "2m": {
     "year": "October 2032",
     "place": "Registrar’s office",
     "look": {
      "0": {
       "name": "Yerasyl’s notebook",
       "t": "On the first page: “A registrar’s job is to record the truth.” Underlined twice."
      }
     },
     "lines": {
      "0": {
       "t": "A student called Yerasyl has come to the registrar’s office as an intern."
      },
      "1": {
       "who": "Aidos",
       "t": "Let me show you how to enter someone in the database."
      },
      "2": {
       "who": "Yerasyl",
       "t": "What do I do if someone’s papers are incomplete? I’m learning by watching you."
      }
     },
     "acts": {
      "0": {
       "t": "Leave the question unanswered",
       "say": "You’ll find out later.",
       "rw": "Yerasyl",
       "re": "All right.",
       "r": "Yerasyl asked no more questions. Aidos turned back to the screen.",
       "so": "Yerasyl got his answer from someone else: “Just enter them.”"
      },
      "1": {
       "t": "Suggest entering his friend and splitting the money",
       "say": "Got a friend who won’t come to class? We’ll enter him and split the stipend.",
       "rw": "Yerasyl",
       "re": "Can we do that? Well, you know best...",
       "r": "Another fake student was added to the database. This time it was Aidos’s own idea.",
       "so": "No one ordered you to do this. Both Yerasyl and his friend were called in by the investigators."
      },
      "2": {
       "t": "Teach him to check every name",
       "say": "No documents, no entry. No matter who asks.",
       "rw": "Yerasyl",
       "re": "Got it. Let me write that down.",
       "r": "Yerasyl wrote the rule in his notebook. He checked the next name himself.",
       "so": "A month later Yerasyl refused to enter ten names without documents. He had learned that from you."
      }
     }
    },
    "3a": {
     "year": "November 2032",
     "place": "College corridor",
     "lines": {
      "0": {
       "who": "Parent",
       "t": "They told my child there were no free places. But there are thirty new students on that list."
      },
      "1": {
       "who": "Aidos",
       "t": "Have you tried to find them?"
      },
      "2": {
       "who": "Parent",
       "t": "I haven’t seen a single one. Who are they?"
      }
     },
     "look": {
      "0": {
       "name": "List on the wall",
       "t": "Thirty names. Someone has pencilled a question mark beside them."
      }
     },
     "acts": {
      "0": {
       "t": "Tell the truth and help file a complaint",
       "r": "They wrote the complaint together. It was registered that same day.",
       "so": "After that complaint, all thirty places were rechecked.",
       "say": "Paper students have taken your child’s place. Let’s write the complaint together.",
       "rw": "Parent",
       "re": "Thank you. You’re the first person to tell me the truth."
      },
      "1": {
       "t": "Say “I don’t know” and leave",
       "r": "The parent stood in front of the list for a long time.",
       "so": "That child never got into college and ended up loading trucks.",
       "say": "I don’t know. I’m in a hurry.",
       "rw": "Parent",
       "re": "Aren’t you the registrar?"
      },
      "2": {
       "t": "Take money to “put them on the waiting list”",
       "r": "The parent handed over the last money in the wallet.",
       "so": "The money you took from the parent became a separate case.",
       "say": "I’ll put your child on the waiting list. But it costs.",
       "rw": "Parent",
       "re": "I’ll find the money. I just want my child to study."
      }
     }
    },
    "3b": {
     "year": "December 2032",
     "place": "Founder’s office",
     "lines": {
      "0": {
       "who": "Founder",
       "t": "Now sign the certificate: thirty students have completed their course."
      },
      "1": {
       "who": "Aidos",
       "t": "But there were no classes."
      },
      "2": {
       "t": "Aidos’s name is already printed on the last page."
      }
     },
     "look": {
      "0": {
       "name": "Photo of the empty classroom",
       "t": "A cracked wall, dusty desks. No one has sat here for a year."
      }
     },
     "acts": {
      "0": {
       "t": "Refuse to sign and hand it back",
       "r": "Aidos handed the certificate back. The signature line stayed blank.",
       "so": "The unsigned certificate stopped the next state payment.",
       "say": "I won’t sign for classes I never saw.",
       "rw": "Founder",
       "re": "Then you’ve only yourself to blame."
      },
      "1": {
       "t": "Call in sick",
       "r": "Aidos spent two weeks at home. Someone else signed the certificate for him.",
       "so": "While you were away, the state made another payment. You had known it was coming.",
       "say": "I’m ill. I’m taking some time off.",
       "rw": "Founder",
       "re": "Go ahead. We’ll finish it without you."
      },
      "2": {
       "t": "Sign the certificate",
       "r": "Two seconds with the pen. The signature came out clear.",
       "so": "Handwriting analysis confirmed that the signature was yours.",
       "say": "Give me your pen.",
       "rw": "Founder",
       "re": "Here. It won’t take long."
      }
     }
    },
    "4a": {
     "year": "January 2033",
     "place": "The office at night",
     "lines": {
      "0": {
       "who": "Founder",
       "t": "If there’s an inspection, it’ll all be on you. You’re the registrar."
      },
      "1": {
       "who": "Aidos",
       "t": "Are you threatening me?"
      },
      "2": {
       "who": "Founder",
       "t": "If you’re smart, you’ll forget everything after tonight."
      }
     },
     "look": {
      "0": {
       "name": "Database access log",
       "t": "It shows who logged in, when and from which computer. It cannot be erased."
      }
     },
     "acts": {
      "0": {
       "t": "Copy the access log for investigators",
       "r": "The progress bar crept forward. Aidos never took his eyes off the window.",
       "so": "The access log showed who had given the order, down to the minute.",
       "say": "The log shows who was in the system. I’ll copy it.",
       "rw": "Founder",
       "re": "Are you still here?"
      },
      "1": {
       "t": "Resign",
       "r": "Aidos put his key on the desk. No one stopped him.",
       "so": "After you left, the founder destroyed half the evidence. The other half was more than enough.",
       "say": "I don’t work here any more.",
       "rw": "Founder",
       "re": "A wise decision."
      },
      "2": {
       "t": "Agree: “Double my share”",
       "r": "They shook hands. Now Aidos was part of it too.",
       "so": "The double share was counted as double the damage.",
       "say": "Then double my share.",
       "rw": "Founder",
       "re": "Now that I understand."
      }
     }
    },
    "4b": {
     "year": "January 2033",
     "place": "The office at night",
     "lines": {
      "0": {
       "who": "Founder",
       "t": "A commission is coming tomorrow. Fill in the class registers."
      },
      "1": {
       "who": "Aidos",
       "t": "What classes? No one ever came."
      },
      "2": {
       "who": "Founder",
       "t": "Make it look as if thirty students haven’t missed a day since September."
      }
     },
     "look": {
      "0": {
       "name": "Blank register",
       "t": "A hundred pages. Not a single mark or signature."
      }
     },
     "acts": {
      "0": {
       "t": "Fill in the register overnight",
       "r": "By morning Aidos’s fingers were stained with ink.",
       "so": "The commission saw at once that the register had been filled in with one pen in one night.",
       "say": "I’ll have it done by morning.",
       "rw": "Founder",
       "re": "Make sure the signatures look different."
      },
      "1": {
       "t": "Leave it blank and report it",
       "r": "Aidos gave his name as well. The pages of the register stayed blank.",
       "so": "After your call, the commission arrived a day early.",
       "say": "Tomorrow they’ll show you a completed register. It’s fake.",
       "rw": "Operator",
       "re": "Your report is registered. Can you give your name?"
      },
      "2": {
       "t": "Leave the register on the desk and go home",
       "r": "The office lights were on all night. Someone else filled in the register.",
       "so": "The register was found in your office. It took a long time to explain who had filled it in.",
       "say": "I’m tired. I’m going home.",
       "rw": "Founder",
       "re": "Leave the register here."
      }
     }
    },
    "5a": {
     "year": "February 2033",
     "place": "Investigator’s office",
     "lines": {
      "0": {
       "who": "Investigator",
       "t": "The founder insists the thirty students are real. What do you say?"
      },
      "1": {
       "who": "Aidos",
       "t": "I’ve never seen them."
      },
      "2": {
       "who": "Investigator",
       "t": "Your password is in the system too. Please explain that."
      }
     },
     "look": {
      "0": {
       "name": "Commission’s photo",
       "t": "An empty classroom. Last year’s date is still on the board."
      }
     },
     "acts": {
      "0": {
       "t": "Tell everything from the start",
       "r": "Aidos held out a sheet of paper. There was one number on it: zero.",
       "so": "Your account laid bare the whole story of the thirty false names.",
       "say": "I’ll tell you everything from the start. The number of real students is zero.",
       "rw": "Investigator",
       "re": "Do you have proof?"
      },
      "1": {
       "t": "Dodge: “I’m only the registrar”",
       "r": "The investigator made a note: “Call in again.”",
       "so": "It took the investigators six months to find what you had kept back.",
       "say": "I’m only the registrar.",
       "rw": "Investigator",
       "re": "Then who put them in the database?"
      },
      "2": {
       "t": "Ask your colleagues to tell the truth too",
       "say": "Two of my colleagues are here as well. They saw the list too.",
       "rw": "Investigator",
       "re": "Good. I’ll hear each of you separately.",
       "r": "All three told the same story. Even the dates matched.",
       "so": "Your colleagues came because they trusted you. No one could refute three witnesses.",
       "won": "Two of Aidos’s colleagues also told the truth in court. Aidos had been the first to speak."
      }
     }
    },
    "5b": {
     "year": "February 2033",
     "place": "Empty classroom",
     "lines": {
      "0": {
       "who": "Commission member",
       "t": "There are thirty students on the list. Where are they? I’ll go and look at the registers."
      },
      "1": {
       "t": "The commission member stepped into the next room. The founder began to whisper.",
       "out": {
        "0": "Commission member"
       }
      },
      "2": {
       "who": "Founder",
       "t": "Aidos, find me thirty people within the hour. I’ll pay them."
      },
      "3": {
       "who": "Aidos",
       "t": "Thirty people... They never existed."
      }
     },
     "look": {
      "0": {
       "name": "Front desk",
       "t": "Dust. Someone has written with a finger: “There is no one here.”"
      }
     },
     "acts": {
      "0": {
       "t": "Slip out into the corridor and hide",
       "r": "Aidos sat on the stairs for twenty minutes. The commission waited for him.",
       "so": "The commission wrote in its record: “The registrar avoided answering.”",
       "say": "I’ll be right back.",
       "rw": "Commission member",
       "re": "We’ll wait."
      },
      "1": {
       "t": "Hire fake students",
       "r": "An hour later thirty strangers sat down at the desks. One could not name his own course.",
       "so": "Seven of the hired “students” told the truth that very day.",
       "say": "Give me an hour. I’ll find thirty people.",
       "rw": "Founder",
       "re": "Just make sure they learn their names."
      },
      "2": {
       "t": "Give the commission the real list",
       "r": "Aidos handed over the real list. The founder said nothing.",
       "so": "The fact that you handed over the real list yourself influenced the sentence.",
       "say": "The number of students is zero. I had a part in the false entries too.",
       "rw": "Commission member",
       "re": "Can you repeat that in writing?"
      },
      "3": {
       "t": "Persuade the founder to confess",
       "say": "There’s no point in hiding it. Let’s both tell them, right now.",
       "rw": "Founder",
       "re": "To tell the truth, I’m tired too... All right.",
       "r": "The commission member came back. The founder was the first to speak.",
       "so": "The founder trusted you. He told them himself where the money had gone.",
       "won": "The founder returned part of the money himself. It was Aidos who persuaded him."
      }
     }
    }
   },
   "ends": {
    "clean": {
     "title": "A Living List",
     "role": "Witness",
     "lines": {
      "0": {
       "t": "The state’s money went to real students. The empty classroom opened again."
      },
      "1": {
       "t": "Aidos now teaches computer science there."
      },
      "2": {
       "who": "Daughter",
       "t": "Dad, so what I wrote on my drawing was right!"
      },
      "3": {
       "who": "Aidos",
       "t": "Yes, sweetheart. Now it’s true."
      }
     }
    },
    "closed": {
     "title": "A Real Lesson",
     "role": "Teacher",
     "lines": {
      "0": {
       "t": "Aidos left and began teaching computer science at evening classes."
      },
      "1": {
       "t": "Aidos did not tell the investigator everything. But he was found not to be at fault."
      },
      "2": {
       "t": "The commission found the thirty false names anyway. The founder was convicted."
      },
      "3": {
       "who": "Daughter",
       "t": "Dad, are you really a teacher now?"
      },
      "4": {
       "who": "Aidos",
       "t": "Yes, sweetheart. There are twelve pupils in my class, and they’re all real."
      },
      "5": {
       "who": "Daughter",
       "t": "Dad, aren’t you going back there any more?"
      },
      "6": {
       "who": "Aidos",
       "t": "No, sweetheart. I’ll find another job now."
      }
     }
    },
    "turn": {
     "title": "Starting from Zero",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "Aidos repaid his share of the damage in full. The court took into account that he told the truth himself."
      },
      "1": {
       "t": "He signed up for evening classes. Now he really is studying to be a teacher."
      },
      "2": {
       "who": "Daughter",
       "t": "Dad, I kept my drawing. There’s still time."
      },
      "3": {
       "who": "Aidos",
       "t": "Thank you, sweetheart. I won’t lie any more."
      }
     }
    },
    "scar": {
     "title": "The Empty Desk",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "The founder was convicted. Aidos left the registrar’s office."
      },
      "1": {
       "who": "Daughter",
       "t": "Dad, did you know? If you knew, why didn’t you tell?"
      },
      "2": {
       "who": "Aidos",
       "t": "I knew, sweetheart. I wasn’t brave enough to say it."
      }
     }
    },
    "fall": {
     "title": "Thirty names",
     "role": "Defendant",
     "lines": {
      "0": {
       "t": "One dawn there was a knock at the door. The flat and the car were sold to repay the damage."
      },
      "1": {
       "t": "Aidos spent his daughter’s birthday in prison."
      },
      "2": {
       "who": "Aidos",
       "t": "I only wanted to buy you some paints..."
      },
      "3": {
       "t": "Her drawing stayed in a box: “My dad is a teacher.”"
      }
     }
    }
   },
   "lead": {
    "who": "Yerasyl",
    "good": "Yerasyl is now a registrar himself. He never enters a name without documents.",
    "grey": "At another college Yerasyl came across a list just like this one. Not knowing what to do, he quit.",
    "bad": "Yerasyl and his friend paid back the stipend. Yerasyl was dismissed from his internship."
   },
   "future": {
    "high": "Aidos teaches computer science. He has thirty pupils in his class, and every one of them is real.",
    "mid": "Aidos works two jobs. He is only now getting closer to his dream of teaching.",
    "low": "Aidos is still paying off his debt. His dream of teaching has been put off."
   }
  },
  "3": {
   "title": "The Night Road",
   "hero": "Yerlan, 22, driver",
   "teaser": "Speed: 97. The police officer asks for his papers.",
   "nodes": {
    "1": {
     "year": "November 2029",
     "place": "Highway at night",
     "lines": {
      "0": {
       "t": "The sign says 60. Yerlan was driving at 97 kilometres an hour."
      },
      "1": {
       "who": "Police officer",
       "t": "Your documents, please. The fine is twenty thousand tenge."
      },
      "2": {
       "who": "Yerlan",
       "t": "I was in a hurry..."
      },
      "3": {
       "who": "Nurlan",
       "t": "Slip ten thousand in with your papers. Half the price of the fine."
      }
     },
     "look": {
      "0": {
       "name": "Body camera",
       "t": "A small red light glows on the officer’s chest. Everything is being recorded."
      },
      "1": {
       "name": "Phone",
       "t": "A message from his mother: “Don’t rush, son. The tea will stay warm.”"
      }
     },
     "acts": {
      "0": {
       "t": "Apply pressure: “I know people”",
       "r": "The friend did not pick up. The officer went on filling in the report.",
       "so": "Saying “I know people” did not lower the fine. The whole station watched the video.",
       "say": "I’m going to call someone I know.",
       "rw": "Police officer",
       "re": "Go ahead. I’ll be writing the report anyway."
      },
      "1": {
       "t": "Slip 10,000 in with the papers",
       "r": "The officer did not take the money. The red light on his camera is still on.",
       "so": "The officer did not take the money. But attempting to bribe him became a separate case.",
       "say": "Here are my papers. Take a look inside.",
       "rw": "Police officer",
       "re": "Take your money back. This is all being recorded."
      },
      "2": {
       "t": "Admit fault and sign the report",
       "r": "Yerlan signed the report. It was over in three minutes.",
       "so": "You admitted fault at once. So apart from the fine, there was no case against you.",
       "say": "Yes, I was speeding. It’s my fault.",
       "rw": "Police officer",
       "re": "Thank you for being honest."
      }
     }
    },
    "2a": {
     "year": "December 2029",
     "place": "Car park",
     "lines": {
      "0": {
       "who": "Nurlan",
       "t": "Twenty thousand, your fine? I know a guy. Give him five and he’ll wipe it from the database."
      },
      "1": {
       "who": "Yerlan",
       "t": "Can you really wipe it from the database?"
      },
      "2": {
       "who": "Nurlan",
       "t": "He passes the money on to the right person. You won’t see anyone."
      }
     },
     "look": {
      "0": {
       "name": "Fine notice",
       "t": "Amount: 20,000 tenge. When and how to pay is clearly stated. Not a word about middlemen."
      }
     },
     "acts": {
      "0": {
       "t": "Send the middleman 5,000",
       "r": "The five thousand was gone. The fine was still in the database.",
       "so": "When the middleman was arrested, your transfer was found on his phone.",
       "say": "All right, send me the number.",
       "rw": "Nurlan",
       "re": "It’ll be sorted today."
      },
      "1": {
       "t": "Pay the 20,000 fine the legal way",
       "r": "The screen said “Paid”. The matter of the fine was closed.",
       "so": "You paid twenty thousand and were free. Those who paid five lost the money and still had the fine.",
       "say": "No need. It was my fault, and I’ll pay the fine myself.",
       "rw": "Nurlan",
       "re": "You could have saved fifteen thousand!"
      },
      "2": {
       "t": "Don’t pay, just forget about it",
       "r": "The paper was torn in two. The fine did not go away.",
       "so": "The unpaid fine reached the bailiff. Your salary card was blocked.",
       "say": "It’s just a piece of paper. It’ll be forgotten.",
       "rw": "Nurlan",
       "re": "You may forget. They won’t."
      }
     }
    },
    "2b": {
     "year": "November 2029",
     "place": "Police station",
     "lines": {
      "0": {
       "who": "Investigator",
       "t": "A case has been opened because you offered money to an officer. You’ll answer for it now."
      },
      "1": {
       "who": "Yerlan",
       "t": "I never thought it would come to this."
      },
      "2": {
       "t": "The investigator went out to fetch some papers. Nurlan moved closer.",
       "out": {
        "0": "Investigator"
       }
      },
      "3": {
       "who": "Nurlan",
       "t": "Don’t worry. Someone can lose that video. Only fifty thousand."
      }
     },
     "look": {
      "0": {
       "name": "Video recording",
       "t": "Twelve minutes long. Copies are kept in two places."
      }
     },
     "acts": {
      "0": {
       "t": "Pay to have the video “lost”",
       "r": "The fifty thousand was gone. The video was still there.",
       "so": "The video that was supposed to vanish did not. Instead, a second case was added.",
       "say": "I’ll send the fifty thousand now.",
       "rw": "Nurlan",
       "re": "Tomorrow that video won’t exist."
      },
      "1": {
       "t": "Refuse and tell the investigator everything",
       "r": "The investigator came back. Yerlan told him everything and signed his statement.",
       "so": "Your confession went on record on the very first day.",
       "say": "I tried to give the officer money. That was my mistake.",
       "rw": "Investigator",
       "re": "We’ll put that on record."
      },
      "2": {
       "t": "Put it off: “We’ll see”",
       "r": "Yerlan did not say no. Nurlan had already texted the middleman.",
       "so": "What you left undecided, Nurlan decided in your name.",
       "say": "We’ll see later.",
       "rw": "Nurlan",
       "re": "So we have a deal."
      }
     }
    },
    "2m": {
     "year": "December 2029",
     "place": "Drivers’ canteen",
     "look": {
      "0": {
       "name": "Daniyar’s fine",
       "t": "Amount: ten thousand tenge. How to pay is written on the back. Daniyar has not turned it over."
      }
     },
     "lines": {
      "0": {
       "t": "Lunchtime. Daniyar, a new driver, has sat down next to Yerlan."
      },
      "1": {
       "who": "Yerlan",
       "t": "Why aren’t you eating, Daniyar?"
      },
      "2": {
       "who": "Daniyar",
       "t": "I got my first fine, brother. Ten thousand. I don’t know what to do."
      }
     },
     "acts": {
      "0": {
       "t": "Suggest paying Nurlan",
       "say": "Why pay in full? Give Nurlan two thousand and he’ll sort it out.",
       "rw": "Daniyar",
       "re": "I trust you, brother.",
       "r": "Daniyar paid two thousand. The fine remained, and a late fee was added.",
       "so": "Daniyar heard about this way from you. He turned out to be one of those who were cheated."
      },
      "1": {
       "t": "Look at the fine together and help him pay",
       "say": "Come on, let’s look at it together. If you’re short, I’ll lend you some.",
       "rw": "Daniyar",
       "re": "Thank you, brother. I was scared.",
       "r": "Daniyar paid the fine that same day. He paid back the loan in two weeks.",
       "so": "Later Nurlan came to Daniyar too. But he remembered your advice and refused."
      },
      "2": {
       "t": "Say “It happens to everyone” and leave",
       "say": "Never mind. It happens to everyone.",
       "rw": "Daniyar",
       "re": "Yeah, I suppose...",
       "r": "Daniyar put the paper in his pocket. Nurlan was watching from the next table.",
       "so": "That same day Nurlan came up to Daniyar himself. You had not warned him."
      }
     }
    },
    "3a": {
     "year": "January 2030",
     "place": "Company office",
     "lines": {
      "0": {
       "who": "Employer",
       "t": "Yerlan, you were in a company car that night. I need a report."
      },
      "1": {
       "who": "Yerlan",
       "t": "Yes, it was my shift."
      },
      "2": {
       "who": "Employer",
       "t": "Just write that nothing happened. Otherwise we all lose our bonus."
      }
     },
     "look": {
      "0": {
       "name": "Blank report",
       "t": "Just one question: “Were there any traffic violations this quarter?”"
      }
     },
     "acts": {
      "0": {
       "t": "Report what really happened",
       "r": "His boss read the report twice. Then he accepted it.",
       "so": "The insurance company saw your report and kept the contract.",
       "say": "I wrote what happened.",
       "rw": "Employer",
       "re": "We’re going to lose our bonus!"
      },
      "1": {
       "t": "Leave the line blank",
       "r": "The word “no” appeared on the blank line. Yerlan watched it happen.",
       "so": "Your boss filled in the blank line. It was your name under the false report.",
       "say": "Please fill this in yourself.",
       "rw": "Employer",
       "re": "Then I’ll write “no”."
      },
      "2": {
       "t": "Sign it: “No violations”",
       "r": "The whole department got its bonus. A month later the report was checked against the video.",
       "so": "The false report was exposed within a month. Both the bonus and the job were gone.",
       "say": "No violations. Signed.",
       "rw": "Employer",
       "re": "Now that’s our man!"
      }
     }
    },
    "3b": {
     "year": "January 2030",
     "place": "Bus stop, evening",
     "lines": {
      "0": {
       "who": "Nurlan",
       "t": "The middleman wants another thirty thousand. If you don’t pay, he’ll send your messages to the police."
      },
      "1": {
       "who": "Nurlan",
       "t": "I made the deal in your name. The middleman is waiting for thirty thousand. If you don’t pay, he’ll go to the police."
      },
      "2": {
       "who": "Yerlan",
       "t": "He said it was all over!"
      },
      "3": {
       "who": "Yerlan",
       "t": "I never told you yes!"
      },
      "4": {
       "who": "Nurlan",
       "t": "I’m only passing it on. No hard feelings."
      }
     },
     "look": {
      "0": {
       "name": "Unknown number",
       "t": "“You have two days.” The last digits of the number are the same as Nurlan’s."
      }
     },
     "acts": {
      "0": {
       "t": "Pay the 30,000",
       "r": "The answer came at once: “Good man. See you next month.”",
       "so": "A blackmailer keeps coming back as long as you pay. The thirty thousand transfer is in the case file.",
       "say": "I’ve sent the thirty thousand. Let this be the end.",
       "rw": "Nurlan",
       "re": "I’ll let him know."
      },
      "1": {
       "t": "Report the threats",
       "r": "The report was registered. Yerlan did not delete a single message.",
       "so": "The number was traced. The “middleman” turned out to be Nurlan himself.",
       "say": "I’m being threatened for money. I made a mistake too, and I’ll tell you about that as well.",
       "rw": "Operator",
       "re": "Don’t delete the messages. They’re evidence."
      },
      "2": {
       "t": "Block the number and tell no one",
       "r": "The phone went quiet. Nurlan did not call either.",
       "so": "You kept quiet, and Nurlan threatened three more drivers in the same way.",
       "say": "If I block him, he’ll give up.",
       "rw": "Nurlan",
       "re": "Are you going to block me too?"
      }
     }
    },
    "4a": {
     "year": "February 2030",
     "place": "Police station corridor",
     "lines": {
      "0": {
       "who": "Police officer",
       "t": "Yerlan, you may remember me. Nurlan has been arrested. He promised to wipe fines and took money from fourteen people."
      },
      "1": {
       "who": "Yerlan",
       "t": "He made me the same offer. But I didn’t pay."
      },
      "2": {
       "who": "Police officer",
       "t": "Your evidence in court would help those people. You don’t have to come: no one is accusing you of anything."
      }
     },
     "look": {
      "0": {
       "name": "Board of honour",
       "t": "Ten years of service. Not one complaint."
      }
     },
     "acts": {
      "0": {
       "t": "Agree to be a witness",
       "r": "Yerlan agreed to be a witness. The trial is in a month.",
       "so": "Your decision helped the fourteen people who had been cheated.",
       "say": "All right. I’ll tell them what I heard.",
       "rw": "Police officer",
       "re": "Thank you. It means a lot to those people."
      },
      "1": {
       "t": "Decline and go home",
       "r": "The officer nodded. Yerlan said goodbye and went home.",
       "so": "That trial was not your case. Other drivers testified about Nurlan.",
       "say": "My case is closed. I’m going home.",
       "rw": "Police officer",
       "re": "I understand. Safe journey."
      },
      "2": {
       "t": "Protect Nurlan and lie",
       "r": "The officer showed him the message on Nurlan’s phone. Yerlan’s answer stayed on record.",
       "so": "Nurlan’s own message exposed your lie at once.",
       "say": "Nurlan never asked me for anything.",
       "rw": "Police officer",
       "re": "But here’s his message: “Give me five thousand and I’ll get it wiped.”"
      }
     }
    },
    "4b": {
     "year": "February 2030",
     "place": "Home, kitchen",
     "lines": {
      "0": {
       "t": "The police have been to Yerlan’s home looking for him."
      },
      "1": {
       "who": "Mother",
       "t": "Son, what do they want? You told me everything was fine."
      },
      "2": {
       "who": "Yerlan",
       "t": "Mum... how do I say this?"
      }
     },
     "look": {
      "0": {
       "name": "His mother’s phone",
       "t": "A number dialled three times: “Yerlan, my son.” No answer."
      },
      "1": {
       "name": "Family photo",
       "t": "Yerlan beside his first car. His mother saved for it for five years."
      }
     },
     "acts": {
      "0": {
       "t": "Tell her everything and go to the police yourself",
       "r": "She was silent for a long time. Then she put on her coat.",
       "so": "The first line of the record says that you came in yourself.",
       "say": "Mum, I made a mistake. Let me tell you everything.",
       "rw": "Mother",
       "re": "We’ll go together."
      },
      "1": {
       "t": "Say “I’ll tell you later” and leave",
       "r": "Two cups of tea went cold on the table.",
       "so": "Your mother heard from the investigator the truth you had not told her.",
       "say": "I’ll tell you later.",
       "rw": "Mother",
       "re": "But I’ve already poured the tea..."
      },
      "2": {
       "t": "Persuade her to lie",
       "r": "She lowered her eyes. She had never told a lie before.",
       "so": "Your mother was called in too. She could not bring herself to lie for you.",
       "say": "If they ask, say I was at home that night.",
       "rw": "Mother",
       "re": "For you... all right."
      }
     }
    },
    "5a": {
     "year": "March 2030",
     "place": "Courtroom",
     "lines": {
      "0": {
       "who": "Prosecutor",
       "t": "That night you offered a police officer money. Tell us what happened."
      },
      "1": {
       "who": "Prosecutor",
       "t": "You sent money to a middleman. Tell us what happened."
      },
      "2": {
       "who": "Prosecutor",
       "t": "It was you who sent Daniyar to the middleman. Tell us what happened."
      },
      "3": {
       "who": "Yerlan",
       "t": "I understand the question."
      },
      "4": {
       "who": "Prosecutor",
       "t": "We have the evidence. Don’t hide your own mistake either."
      }
     },
     "look": {
      "0": {
       "name": "Evidence on the screen",
       "t": "A list of videos and messages. Each has a date and time."
      }
     },
     "acts": {
      "0": {
       "t": "Tell it exactly as it was",
       "r": "The courtroom fell silent. Yerlan spoke of his own mistake.",
       "so": "Your words matched the evidence. The court believed you.",
       "say": "I’ll tell you everything. I’m to blame.",
       "rw": "Prosecutor",
       "re": "Your words match the evidence."
      },
      "1": {
       "t": "Answer “I don’t remember”",
       "r": "The screen showed it all from the start. Yerlan stared at the floor.",
       "so": "Your “I don’t remember” stayed on record. The screen showed everything.",
       "say": "I don’t remember.",
       "rw": "Prosecutor",
       "re": "Then let’s look at the screen."
      },
      "2": {
       "t": "Persuade Nurlan to tell the truth too",
       "say": "Nurlan, you tell them too. We were both wrong.",
       "rw": "Prosecutor",
       "re": "The court will hear you both.",
       "r": "At the back of the room Nurlan stood up. He told them himself whom he had taken money from, and how much.",
       "so": "Nurlan trusted you. He agreed to return the money himself.",
       "won": "Nurlan began returning the money himself. It was Yerlan who persuaded him."
      }
     }
    },
    "5b": {
     "year": "March 2030",
     "place": "Police station",
     "lines": {
      "0": {
       "who": "Nurlan",
       "t": "Write that the officer asked for the money himself. Then you’re off the hook."
      },
      "1": {
       "who": "Yerlan",
       "t": "What about the video?"
      },
      "2": {
       "who": "Investigator",
       "t": "Whom did you pay, and what for? Tell me in your own words."
      }
     },
     "look": {
      "0": {
       "name": "The officer’s photo",
       "t": "It hangs on the board of honour. Ten years of service, not one complaint."
      }
     },
     "acts": {
      "0": {
       "t": "Say the officer was honest",
       "r": "The investigator wrote down every word. For the first time, Yerlan looked up.",
       "so": "The truth you told at the last moment saved an honest man.",
       "say": "He acted by the law. I was the one lying.",
       "rw": "Investigator",
       "re": "We’ll write that down."
      },
      "1": {
       "t": "Blame the officer",
       "r": "Yerlan signed the false statement. The investigator played the video.",
       "so": "The video is twelve minutes long. Your statement fell apart in the first one.",
       "say": "The officer asked for the money himself.",
       "rw": "Investigator",
       "re": "Are you sure about that?"
      },
      "2": {
       "t": "Answer “I don’t remember”",
       "r": "The investigator put down his pen and switched on the screen.",
       "so": "Because you said you did not remember, an honest officer was under review for two more weeks.",
       "say": "I don’t remember.",
       "rw": "Investigator",
       "re": "The camera remembers everything."
      },
      "3": {
       "t": "Persuade Nurlan to tell the truth too",
       "say": "No, Nurlan. We won’t smear an honest man. Let’s both tell the truth.",
       "rw": "Nurlan",
       "re": "I’m tired too... All right, let’s tell them.",
       "r": "Nurlan looked at the investigator and told him everything. The officer was not smeared.",
       "so": "Nurlan trusted you. He agreed to return the money himself.",
       "won": "Nurlan began returning the money himself. It was Yerlan who persuaded him."
      }
     }
    },
    "5c": {
     "year": "March 2030",
     "place": "Courtroom",
     "lines": {
      "0": {
       "t": "Nurlan’s case is being heard today. Yerlan is here as a witness."
      },
      "1": {
       "who": "Prosecutor",
       "t": "What did Nurlan offer you?"
      },
      "2": {
       "who": "Yerlan",
       "t": "It all happened after that fine."
      }
     },
     "look": {
      "0": {
       "name": "Evidence on the screen",
       "t": "A list of the fourteen people who sent Nurlan money. Yerlan’s name is not on it."
      }
     },
     "acts": {
      "0": {
       "t": "Say what happened",
       "say": "He offered to get my fine wiped for five thousand. I refused.",
       "rw": "Prosecutor",
       "re": "Thank you. No further questions for the witness.",
       "r": "It took two minutes. Yerlan sat down.",
       "so": "After your testimony, fourteen people got their money back."
      },
      "1": {
       "t": "Answer “I don’t remember”",
       "say": "I don’t remember exactly.",
       "rw": "Prosecutor",
       "re": "Very well. We’ll hear the other witnesses.",
       "r": "Yerlan sat down. The next witness came forward.",
       "so": "You gave no clear answer. Other witnesses exposed Nurlan."
      },
      "2": {
       "t": "Urge Nurlan to confess",
       "say": "Nurlan, give the money back yourself. It’ll be easier for everyone.",
       "rw": "Prosecutor",
       "re": "Defendant, you may speak.",
       "r": "Nurlan was silent for a long time. Then he confessed everything.",
       "so": "Nurlan trusted you. He agreed to return the money himself.",
       "won": "Nurlan began returning the money himself. It was Yerlan who persuaded him."
      }
     }
    }
   },
   "ends": {
    "clean": {
     "title": "A Quiet Night",
     "role": "Citizen",
     "lines": {
      "0": {
       "t": "Nurlan was convicted. Fourteen drivers got their money back."
      },
      "1": {
       "t": "A year later Yerlan became a senior driver. Now he sets off ten minutes early."
      },
      "2": {
       "who": "Mother",
       "t": "You’re home? The tea’s still hot."
      },
      "3": {
       "who": "Yerlan",
       "t": "I’m home, Mum. I didn’t rush."
      }
     }
    },
    "closed": {
     "title": "The Fine Is Closed",
     "role": "Citizen",
     "lines": {
      "0": {
       "t": "The day he paid the fine, Yerlan’s case was closed. No one bothered him again."
      },
      "1": {
       "t": "Yerlan paid the fine with the late fee. That closed his case."
      },
      "2": {
       "t": "The cheated drivers brought Nurlan’s scheme to light. Yerlan read about it in the news."
      },
      "3": {
       "t": "Other witnesses exposed Nurlan in court."
      },
      "4": {
       "who": "Mother",
       "t": "You’re home early today, son."
      },
      "5": {
       "who": "Yerlan",
       "t": "I’ve finished work, Mum. Let’s have some tea."
      }
     }
    },
    "turn": {
     "title": "Cold Tea",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "Yerlan’s words matched the video. The court took that into account, but the fine was large."
      },
      "1": {
       "t": "Because he reported the threats himself, Yerlan was released from liability. But he never got his money back."
      },
      "2": {
       "t": "Yerlan came in and told the truth himself. The court took this into account and gave a lighter sentence."
      },
      "3": {
       "t": "He no longer speaks to Nurlan."
      },
      "4": {
       "who": "Mother",
       "t": "The tea’s gone cold. Never mind, we’ll make some more."
      },
      "5": {
       "who": "Yerlan",
       "t": "Thank you, Mum. From now on I’ll tell you things straight away."
      }
     }
    },
    "scar": {
     "title": "Video recording",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "When Yerlan applied for a new job, they asked about that case."
      },
      "1": {
       "who": "Employer",
       "t": "We’ll get back to you."
      },
      "2": {
       "who": "Yerlan",
       "t": "That night again..."
      },
      "3": {
       "t": "No case was brought against Yerlan. But his boss no longer trusts him."
      },
      "4": {
       "who": "Employer",
       "t": "It’s hard to get a straight answer out of you, Yerlan. The new car is going to someone else."
      },
      "5": {
       "who": "Yerlan",
       "t": "I should have said it straight away..."
      }
     }
    },
    "fall": {
     "title": "Twelve Minutes",
     "role": "Defendant",
     "lines": {
      "0": {
       "t": "The company went to court over the false report. Yerlan lost his job."
      },
      "1": {
       "who": "Yerlan",
       "t": "It was a three-minute matter. I made it big myself."
      },
      "2": {
       "t": "Yerlan was held liable for his lie as well. He came to court not as a witness, but as a defendant."
      },
      "3": {
       "who": "Yerlan",
       "t": "I tried to protect Nurlan and ruined myself."
      },
      "4": {
       "t": "The video was played in court from start to finish."
      },
      "5": {
       "t": "Yerlan could no longer work as a driver. Nurlan did not turn up in court."
      },
      "6": {
       "who": "Yerlan",
       "t": "I lost everything over a twenty-thousand fine."
      }
     }
    }
   },
   "lead": {
    "who": "Daniyar",
    "good": "Daniyar is now one of the company’s most trusted drivers. He gives advice to the newcomers himself.",
    "grey": "Daniyar gave money to Nurlan and was cheated. No one had warned him.",
    "bad": "Daniyar was cheated and paid twice as much. “Yerlan told me to do it this way,” he said."
   },
   "future": {
    "high": "Yerlan opened a small haulage company. The bank gave him a loan straight away.",
    "mid": "Yerlan is still a driver. He is rarely given long-distance trips.",
    "low": "No one trusts Yerlan with a vehicle any more. He now loads goods in a warehouse."
   }
  },
  "4": {
   "title": "The Guarantee",
   "hero": "Madina, 28, tutor",
   "teaser": "A parent wants to buy a school place for his child.",
   "nodes": {
    "1": {
     "year": "September 2030",
     "place": "Learning centre",
     "lines": {
      "0": {
       "who": "Parent",
       "t": "I want my son to get into a specialised school. They say you know people."
      },
      "1": {
       "who": "Madina",
       "t": "Who told you that?"
      },
      "2": {
       "t": "Madina does not know anyone. But the rent is due soon."
      }
     },
     "look": {
      "0": {
       "name": "Admission rules",
       "t": "The school admits pupils by exam score only."
      },
      "1": {
       "name": "A pupil’s drawing",
       "t": "“I’m going to be a scientist.” Below: “Ali, 6th grade.”"
      }
     },
     "acts": {
      "0": {
       "t": "Raise his hopes: “We’ll see”",
       "r": "The parent was delighted. Madina knew he had misunderstood her.",
       "so": "The parent believed your “We’ll see” and did not apply to any other school.",
       "say": "We’ll see...",
       "rw": "Parent",
       "re": "Then I trust you!"
      },
      "1": {
       "t": "Say plainly that you only teach",
       "r": "The parent thought it over. He signed Ali up for lessons all the same.",
       "so": "The parent knew the truth from day one. No one ever complained about you.",
       "say": "I don’t sell places. But I’ll prepare Ali well.",
       "rw": "Parent",
       "re": "Thank you for being open with me."
      },
      "2": {
       "t": "Say “I guarantee it” and take the money",
       "r": "The envelope went into Madina’s bag. The promise went with it.",
       "so": "Your “guarantee” is there on a one-page receipt. It became the first piece of evidence.",
       "say": "I guarantee it. Ali will get in.",
       "rw": "Parent",
       "re": "Here’s the money."
      }
     }
    },
    "2a": {
     "year": "November 2030",
     "place": "Learning centre",
     "lines": {
      "0": {
       "who": "Ali",
       "t": "Miss, Dad says we’ll settle it with money. But I want to take the exam myself."
      },
      "1": {
       "who": "Ali",
       "t": "Miss, Dad is looking for another middleman now. But I want to take the exam myself."
      },
      "2": {
       "who": "Madina",
       "t": "Is that what your dad said?"
      },
      "3": {
       "who": "Ali",
       "t": "If he pays, why should I study at all?"
      }
     },
     "look": {
      "0": {
       "name": "Ali’s notebook",
       "t": "A hundred and twenty problems. Beside the last one: “Solved it myself!”"
      }
     },
     "acts": {
      "0": {
       "t": "Invite his father and read the rules together",
       "r": "His father read the rules twice: “So it’s only the score?”",
       "so": "After that talk, Ali’s father stopped looking for a middleman.",
       "say": "Ask your dad to come in. We’ll read the rules together.",
       "rw": "Ali",
       "re": "Really, Miss? I’ll tell him now!"
      },
      "1": {
       "t": "Say “That’s your father’s business”",
       "r": "Ali closed his notebook and stared out of the window.",
       "so": "Ali missed a week of lessons. You did not ask why.",
       "say": "That’s your father’s business.",
       "rw": "Ali",
       "re": "I see, Miss..."
      },
      "2": {
       "t": "Say “Let him pay me, I’m reliable”",
       "r": "That same evening his father brought the money.",
       "so": "They paid because they believed you. Your signature is on the receipt.",
       "say": "Tell your dad to pay me. I’m reliable.",
       "rw": "Ali",
       "re": "So I don’t have to study?"
      }
     }
    },
    "2b": {
     "year": "December 2030",
     "place": "Home, kitchen",
     "lines": {
      "0": {
       "who": "Friend",
       "t": "You took money for one place? There’s another family. They’ll pay double."
      },
      "1": {
       "who": "Madina",
       "t": "And if the child doesn’t get in?"
      },
      "2": {
       "who": "Friend",
       "t": "If he gets in, you take the credit. If he doesn’t, you say it was bad luck."
      }
     },
     "look": {
      "0": {
       "name": "Message from the bank",
       "t": "“Your loan payment is due tomorrow.” This is how pressure begins."
      }
     },
     "acts": {
      "0": {
       "t": "Refuse and return the first payment too",
       "r": "That same day Madina gave Ali’s father his money back.",
       "so": "The receipt for the refund was the only document in your favour.",
       "say": "This isn’t help, it’s fraud. I’m returning the first payment too.",
       "rw": "Friend",
       "re": "Then how will you pay your rent?"
      },
      "1": {
       "t": "Take money from the second family",
       "r": "The money arrived. Madina paid off her loan and lay awake all night.",
       "so": "The second family met the first. They filed the complaint together.",
       "say": "All right. They can send it to my account.",
       "rw": "Friend",
       "re": "You should have said so from the start!"
      },
      "2": {
       "t": "Say “You talk to them” and stay out of it",
       "r": "Her friend made the deal in Madina’s name.",
       "so": "Your friend took money in your name. You did not stop her.",
       "say": "You talk to them. I’m staying out of it.",
       "rw": "Friend",
       "re": "Fine, I’ll speak in your name."
      }
     }
    },
    "2m": {
     "year": "January 2031",
     "place": "Learning centre corridor",
     "look": {
      "0": {
       "name": "Aida’s plan",
       "t": "“A separate plan for every pupil.” Aida stayed up all night making it."
      }
     },
     "lines": {
      "0": {
       "t": "Aida, a new tutor, has joined the centre. She learns by watching Madina."
      },
      "1": {
       "who": "Madina",
       "t": "How did your first lesson go, Aida?"
      },
      "2": {
       "who": "Aida",
       "t": "Fine. But the parents keep asking whether their child will get in. What should I tell them?"
      }
     },
     "acts": {
      "0": {
       "t": "Teach her to tell parents the truth",
       "say": "Say: “I can’t promise a place, but I’ll prepare your child well.”",
       "rw": "Aida",
       "re": "Won’t they leave? All right, I’ll tell them that.",
       "r": "One parent left, five stayed. Aida sent them results every week.",
       "so": "Aida learned from you and never made anyone a false promise."
      },
      "1": {
       "t": "Say “You’ll think of something” and leave",
       "say": "You’ll think of something. My lesson has started.",
       "rw": "Aida",
       "re": "Okay...",
       "r": "Aida just smiled at the parents. They took it as a yes.",
       "so": "Not knowing what to say, Aida gave two families false hope."
      },
      "2": {
       "t": "Teach her to sell guarantees",
       "say": "Say “He’ll get in” and take the money up front. If he doesn’t, we’ll find an excuse.",
       "rw": "Aida",
       "re": "But Madina, that’s a lie... All right, you know best.",
       "r": "That week Aida took money from three families. She had learned Madina’s words by heart.",
       "so": "You taught Aida to deceive. Both your names are in the three families’ complaint."
      }
     }
    },
    "3a": {
     "year": "February 2031",
     "place": "Learning centre",
     "lines": {
      "0": {
       "who": "Parent",
       "t": "Ali was eight points short in the mock exam."
      },
      "1": {
       "who": "Madina",
       "t": "Eight points can be made up. There’s still time."
      },
      "2": {
       "who": "Parent",
       "t": "I’ll pay double. Just give me a piece of paper that says he’ll get in."
      }
     },
     "look": {
      "0": {
       "name": "Mock exam",
       "t": "September: 41 points. February: 62. Ali is improving."
      }
     },
     "acts": {
      "0": {
       "t": "Explain the result and give a lesson plan",
       "r": "Madina wrote down a topic for each lesson. Ali took the plan himself.",
       "so": "Your sheet of paper held work, not promises. Later it showed that you had worked honestly.",
       "say": "I can’t give a guarantee. But I’ll give you a plan for twenty lessons.",
       "rw": "Parent",
       "re": "So it all depends on Ali himself."
      },
      "1": {
       "t": "Assure him: “It’ll be fine”",
       "r": "The parent sighed with relief. Madina looked away.",
       "so": "You kept quiet about the eight points, so Ali got extra help too late.",
       "say": "It’ll be fine.",
       "rw": "Parent",
       "re": "If you say so, I believe you."
      },
      "2": {
       "t": "Take the money and sign a guarantee",
       "r": "There are just a few words on the paper: “He’ll get in. Madina.”",
       "so": "That tiny note was read out in court in full.",
       "say": "All right, I’ll write it.",
       "rw": "Parent",
       "re": "Now I can sleep at night."
      }
     }
    },
    "3b": {
     "year": "February 2031",
     "place": "Learning centre corridor",
     "lines": {
      "0": {
       "who": "Second parent",
       "t": "You promised the very same place to Ali’s father and to me."
      },
      "1": {
       "who": "Madina",
       "t": "I... let me explain."
      },
      "2": {
       "who": "Second parent",
       "t": "It turns out the school has only one place. How do you explain that?"
      }
     },
     "look": {
      "0": {
       "name": "Places available",
       "t": "From the school’s official website: “Places available: 1.”"
      }
     },
     "acts": {
      "0": {
       "t": "Pay both families back",
       "r": "Madina paid both families back. Saying sorry was harder still.",
       "so": "Both families got their money. One withdrew its complaint.",
       "say": "I deceived you. Here’s your money.",
       "rw": "Second parent",
       "re": "And who will give my child his time back?"
      },
      "1": {
       "t": "Show a forged confirmation letter",
       "r": "The letter has the school’s logo, but the font is wrong. Both families filed a complaint that same day.",
       "so": "The school spotted the forgery in a minute. The two families filed the complaint together.",
       "say": "Here, a confirmation letter from the school.",
       "rw": "Second parent",
       "re": "Could I have a copy, please?"
      },
      "2": {
       "t": "Say you’re in a hurry and leave",
       "r": "Her phone rang eleven times before evening.",
       "so": "Eleven unanswered calls were attached to the complaint.",
       "say": "I’m sorry, I’m in a hurry.",
       "rw": "Second parent",
       "re": "Wait! I’m going to call you!"
      }
     }
    },
    "4a": {
     "year": "April 2031",
     "place": "Home, kitchen",
     "lines": {
      "0": {
       "who": "Friend",
       "t": "I’ve made an ad for the centre: “With us you’re one hundred per cent in!”"
      },
      "1": {
       "who": "Madina",
       "t": "One hundred per cent? We’ve never had results like that."
      },
      "2": {
       "who": "Friend",
       "t": "Everyone writes that. Just say yes."
      }
     },
     "look": {
      "0": {
       "name": "Draft of the ad",
       "t": "“100% guarantee.” Below, in tiny letters: “Results depend on the pupil.”"
      }
     },
     "acts": {
      "0": {
       "t": "Put in the real results",
       "r": "Now the ad has two numbers: twelve and seven.",
       "so": "Parents who came through the honest ad trusted you. No one ever said they had been deceived.",
       "say": "Seven of our twelve pupils got in. Let’s write that.",
       "rw": "Friend",
       "re": "Honestly, that’s not bad either."
      },
      "1": {
       "t": "Leave the centre and teach privately",
       "r": "Madina packed her books and left the centre.",
       "so": "You had no part in the ad, but you warned no one. Six families believed it and paid.",
       "say": "I won’t put my name to this ad. I’m leaving the centre.",
       "rw": "Friend",
       "re": "Up to you. The ad will run without you."
      },
      "2": {
       "t": "Approve the ad",
       "r": "Twenty new pupils signed up in a single day.",
       "so": "The investigator treated the words “one hundred per cent” as deception.",
       "say": "All right, run it.",
       "rw": "Friend",
       "re": "Your phone won’t stop ringing tomorrow!"
      }
     }
    },
    "4b": {
     "year": "May 2031",
     "place": "Bus stop, night",
     "lines": {
      "0": {
       "who": "Friend",
       "t": "Someone’s selling the exam answers."
      },
      "1": {
       "who": "Madina",
       "t": "How do you know?"
      },
      "2": {
       "who": "Friend",
       "t": "Buy them and your promise comes true. No one will ever know."
      }
     },
     "look": {
      "0": {
       "name": "Sealed envelope",
       "t": "The exam date is on the outside. There may be nothing inside."
      }
     },
     "acts": {
      "0": {
       "t": "Buy the answers",
       "r": "The file arrived. It held nothing but last year’s questions.",
       "so": "The file you bought was out of date. But the payment left a trail.",
       "say": "Send me the link. I’ll buy them.",
       "rw": "Friend",
       "re": "Hurry, the price is going up."
      },
      "1": {
       "t": "Refuse and report it",
       "r": "Madina told them everything. Her friend put her phone away.",
       "so": "After your report, the person selling the answers was arrested.",
       "say": "Someone is selling exam answers. I want to tell you about myself as well.",
       "rw": "Operator",
       "re": "I’m listening. We’ll register both."
      },
      "2": {
       "t": "Say nothing and take the risk",
       "r": "Two days were left until the exam. Madina sat as if in prayer.",
       "so": "You said nothing about the seller. That same night he cheated nine more people.",
       "say": "Maybe Ali will get in on his own.",
       "rw": "Friend",
       "re": "Up to you. Don’t blame me later."
      }
     }
    },
    "5a": {
     "year": "June 2031",
     "place": "Learning centre corridor",
     "lines": {
      "0": {
       "t": "The exam results are out. Ali was two points short."
      },
      "1": {
       "who": "Ali",
       "t": "Miss, didn’t I study hard enough?"
      },
      "2": {
       "who": "Madina",
       "t": "You did, Ali. You worked very hard."
      },
      "3": {
       "who": "Parent",
       "t": "And what about the promises you made?"
      }
     },
     "look": {
      "0": {
       "name": "Exam paper",
       "t": "Ali’s score is twice last year’s. He really did try."
      }
     },
     "acts": {
      "0": {
       "t": "Be open and offer to prepare again",
       "r": "Madina drew up a new plan. Ali wrote the first line himself.",
       "so": "After your honest talk, Ali did not give up maths.",
       "say": "It’s not your fault. We need one more year.",
       "rw": "Ali",
       "re": "Then I’ll start again."
      },
      "1": {
       "t": "Say “It was a hard exam” and leave",
       "r": "In the corridor Ali kept looking at his result, again and again.",
       "so": "Ali was waiting for a proper answer from you. He stopped studying for six months.",
       "say": "Well, it was a hard exam...",
       "rw": "Ali",
       "re": "Miss, where are you going?"
      },
      "2": {
       "t": "Gather the parents and explain the rules",
       "say": "Tomorrow I’ll call all the parents together. Everyone should know that places aren’t for sale.",
       "rw": "Parent",
       "re": "I’ll come too. I have something to say as well.",
       "r": "Thirty people came to the meeting. Two changed their minds about going to a middleman.",
       "so": "The parents trusted you. No one pays the middleman any more.",
       "won": "Parents no longer go to middlemen. It was Madina who gathered them and told the truth."
      }
     }
    },
    "5b": {
     "year": "June 2031",
     "place": "Learning centre corridor",
     "lines": {
      "0": {
       "t": "The exam results are out. Ali was two points short."
      },
      "1": {
       "who": "Parent",
       "t": "You gave me a guarantee! My child cried all night."
      },
      "2": {
       "who": "Parent",
       "t": "Your ad said “one hundred per cent in”! My child cried all night."
      },
      "3": {
       "who": "Madina",
       "t": "I... thought it would all work out."
      },
      "4": {
       "who": "Ali",
       "t": "Miss, didn’t I study hard enough?"
      }
     },
     "look": {
      "0": {
       "name": "Exam paper",
       "t": "Ali’s score is twice last year’s. He really did try."
      }
     },
     "acts": {
      "0": {
       "t": "Lie: “The committee cheated us”",
       "r": "The parent went to the committee. They showed him the rules.",
       "so": "You blamed the committee falsely. The parent read the rules and understood who had really deceived him.",
       "say": "It’s the committee’s fault. They cheated!",
       "rw": "Parent",
       "re": "Then I’m going to see them right now!"
      },
      "1": {
       "t": "Switch off your phone and leave",
       "r": "Ali was left alone in the corridor.",
       "so": "Ali waited for you for two hours. Then he gave up maths.",
       "say": "I can’t say anything right now.",
       "rw": "Ali",
       "re": "Miss?.."
      },
      "2": {
       "t": "Tell the truth and return the money",
       "r": "Madina returned the money. Then she apologised to Ali.",
       "so": "You returned the money before the trial, and it influenced the sentence.",
       "say": "I deceived you. None of this is Ali’s fault.",
       "rw": "Parent",
       "re": "Say that to my son as well."
      },
      "3": {
       "t": "Tell all the deceived parents together",
       "say": "I deceived you. I’ll gather all the parents and return the money.",
       "rw": "Parent",
       "re": "You’ll say it in front of everyone? Then I’ll help.",
       "r": "At the meeting Madina told them everything herself. She showed them the list of payments too.",
       "so": "The parents trusted you once more. No one pays the middleman any more.",
       "won": "Parents no longer go to middlemen. It was Madina who gathered them and told the truth."
      }
     }
    }
   },
   "ends": {
    "clean": {
     "title": "Two Points",
     "role": "Mentor",
     "lines": {
      "0": {
       "t": "Madina worked with Ali for another year. This time he had points to spare."
      },
      "1": {
       "t": "There’s a waiting list for her class now. No one asks for a “guarantee”."
      },
      "2": {
       "who": "Ali",
       "t": "Miss, I got in by myself!"
      },
      "3": {
       "who": "Madina",
       "t": "Of course you did! I was only there beside you."
      }
     }
    },
    "closed": {
     "title": "Sunday Lesson",
     "role": "Tutor",
     "lines": {
      "0": {
       "t": "Madina now teaches at home. She has few pupils, but she promises no one a place."
      },
      "1": {
       "t": "Ali gave up maths for six months. Then he came back to Madina himself."
      },
      "2": {
       "t": "The centre was fined for false advertising. Madina had nothing to do with it."
      },
      "3": {
       "who": "Ali",
       "t": "Miss, I solved two problems by myself today."
      },
      "4": {
       "who": "Madina",
       "t": "Well done. You’ll solve the next one yourself too."
      }
     }
    },
    "turn": {
     "title": "A Promise Returned",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "Madina returned all the money. The court took this into account and gave a lighter sentence."
      },
      "1": {
       "t": "Madina and Aida visited the families together. They returned the money and apologised."
      },
      "2": {
       "t": "The sign on her door now says: “No guarantees. Only lessons.”"
      },
      "3": {
       "who": "Ali",
       "t": "Miss, I’ve come back to you. I’m going to take the exam myself."
      },
      "4": {
       "who": "Madina",
       "t": "Thank you for trusting me, Ali. Let’s begin."
      }
     }
    },
    "scar": {
     "title": "Lost Trust",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "Madina left the learning centre. There were still people she owed an apology."
      },
      "1": {
       "who": "Parent",
       "t": "We trusted you with our child."
      },
      "2": {
       "who": "Madina",
       "t": "I know. I’m sorry."
      }
     }
    },
    "fall": {
     "title": "The Receipt",
     "role": "Defendant",
     "lines": {
      "0": {
       "t": "The parents sat in a row in court. Madina could not look at them."
      },
      "1": {
       "t": "She was ordered to repay everything. No one calls her their teacher any more."
      },
      "2": {
       "who": "Madina",
       "t": "It was my hand that wrote “He’ll get in.”"
      },
      "3": {
       "who": "Madina",
       "t": "I didn’t stop the words “one hundred per cent”."
      },
      "4": {
       "t": "Ali’s drawing still hangs on the wall: “I’m going to be a scientist.”"
      }
     }
    }
   },
   "lead": {
    "who": "Aida",
    "good": "Aida is now a well-known tutor. The first thing she tells parents is: “I give no guarantees.”",
    "grey": "Aida fell out with two families and gave up tutoring.",
    "bad": "Aida paid three families back. She no longer teaches."
   },
   "future": {
    "high": "Madina has her own learning centre. On the wall there are no guarantees, only photos of her pupils.",
    "mid": "Madina has a few pupils. During the day she works in a library.",
    "low": "Madina has only just paid off her debt. Few people come to her lessons even now."
   }
  },
  "5": {
   "title": "The Roof",
   "hero": "Arman, 27, education office engineer",
   "teaser": "The school has been repaired. But only on paper.",
   "nodes": {
    "1": {
     "year": "August 2033",
     "place": "Schoolyard",
     "lines": {
      "0": {
       "t": "The certificate says the school roof has been repaired. But there is a new crack in the wall."
      },
      "1": {
       "who": "Contractor",
       "t": "It’s nothing. Sign, and this envelope is yours."
      },
      "2": {
       "who": "Arman",
       "t": "This crack wasn’t here yesterday."
      }
     },
     "look": {
      "0": {
       "name": "Crack",
       "t": "A finger fits inside. The steel bars shown in the design are nowhere to be seen."
      },
      "1": {
       "name": "A child’s drawing",
       "t": "“My school.” In the corner: “Aruzhan, 8th grade.” She is Arman’s little sister."
      }
     },
     "acts": {
      "0": {
       "t": "Take the envelope and sign",
       "r": "The envelope slid easily into his pocket. The crack stayed where it was.",
       "so": "Yours was the first name the contractor gave. The sum in the envelope was written in his notebook.",
       "say": "All right. Got a pen?",
       "rw": "Contractor",
       "re": "You’re easy to work with!"
      },
      "1": {
       "t": "Take no money, but sign on the boss’s orders",
       "r": "“I didn’t take any money,” thought Arman. But the certificate was now valid.",
       "so": "You took no money. But your signature is on the certificate that says “work completed in full”.",
       "say": "I don’t want money. The boss told me to, so I’ll sign.",
       "rw": "Contractor",
       "re": "Even better."
      },
      "2": {
       "t": "Photograph the defect and return the certificate",
       "r": "Arman attached the photo to the certificate and wrote “Not accepted”.",
       "so": "The dated photo of the crack became the foundation of the whole case.",
       "say": "I won’t accept this. Fix the wall first.",
       "rw": "Contractor",
       "re": "And what will your boss say?"
      }
     }
    },
    "2a": {
     "year": "August 2033",
     "place": "The boss’s office",
     "lines": {
      "0": {
       "who": "Boss",
       "t": "You sent that certificate back and wrecked the whole schedule. The school has to open on the first of September."
      },
      "1": {
       "who": "Arman",
       "t": "The wall is cracked. It’s dangerous for the children."
      },
      "2": {
       "who": "Boss",
       "t": "We’ve found another engineer who’ll sign. All you have to do is keep quiet."
      }
     },
     "look": {
      "0": {
       "name": "New certificate",
       "t": "Arman’s name is crossed out. Someone else’s signature is there instead."
      }
     },
     "acts": {
      "0": {
       "t": "File a written objection",
       "r": "The secretary registered the page and gave him a number. The boss’s tone changed.",
       "so": "Your registered objection was the first sign that the certificate was unlawful.",
       "say": "Then I’ll put my objection on record in writing.",
       "rw": "Boss",
       "re": "Are you going against me?"
      },
      "1": {
       "t": "Say “It’s your decision”",
       "r": "The certificate was accepted that same day. On the first of September the children walked into the classroom.",
       "so": "You knew of the danger but did not report it officially. The school opened on time.",
       "say": "It’s your decision.",
       "rw": "Boss",
       "re": "That’s more like it."
      },
      "2": {
       "t": "Take a bonus for staying silent",
       "r": "The order says: “For outstanding results.”",
       "so": "The bonus “for outstanding results” was ruled to be a bribe.",
       "say": "All right. I’ll keep quiet.",
       "rw": "Boss",
       "re": "Your bonus is already in the order."
      }
     }
    },
    "2b": {
     "year": "September 2033",
     "place": "Restaurant",
     "lines": {
      "0": {
       "who": "Contractor",
       "t": "Good work! The certificates for two more schools are ready."
      },
      "1": {
       "who": "Arman",
       "t": "I haven’t even seen those schools."
      },
      "2": {
       "who": "Contractor",
       "t": "Same terms as before. You don’t look, we don’t forget you."
      },
      "3": {
       "who": "Contractor",
       "t": "Your boss knows everything. You just sign, and we don’t forget you."
      }
     },
     "look": {
      "0": {
       "name": "List of materials",
       "t": "On paper: “Steel bars: 4 tonnes.” In pencil: “really 1”."
      }
     },
     "acts": {
      "0": {
       "t": "Refuse and demand a check",
       "r": "The contractor’s smile faded. Arman stood up.",
       "so": "After your demand, repairs at two schools were halted. No one was hurt there.",
       "say": "Tomorrow I’ll inspect all three schools myself. We’ll check the materials too.",
       "rw": "Contractor",
       "re": "We had a deal!"
      },
      "1": {
       "t": "Sign two more certificates",
       "r": "Arman did not even read the second and third certificates.",
       "so": "Your signature is there for all three schools. The damage tripled.",
       "say": "Where do I sign?",
       "rw": "Contractor",
       "re": "Here and here. No need to read it."
      },
      "2": {
       "t": "Say “Let’s talk later” and leave",
       "r": "Arman closed the door. The certificates stayed on the desk.",
       "so": "That evening you learned that materials were missing. But you told no one.",
       "say": "Let’s talk later.",
       "rw": "Contractor",
       "re": "You’re with us, aren’t you?"
      }
     }
    },
    "2m": {
     "year": "September 2033",
     "place": "Education department corridor",
     "look": {
      "0": {
       "name": "Bauyrzhan’s photo",
       "t": "The kindergarten wall. The crack reaches the ceiling."
      }
     },
     "lines": {
      "0": {
       "t": "Bauyrzhan, a young engineer, has been told to approve a kindergarten. He is waiting for Arman in the corridor."
      },
      "1": {
       "who": "Arman",
       "t": "How’s the kindergarten roof?"
      },
      "2": {
       "who": "Bauyrzhan",
       "t": "One corner is damp. This is my first certificate. What would you do in my place?"
      }
     },
     "acts": {
      "0": {
       "t": "Suggest signing unseen and splitting the money",
       "say": "Just sign it. I’ll ask the contractor for money and we’ll split it.",
       "rw": "Bauyrzhan",
       "re": "Is that right, brother? All right, I’ll trust you...",
       "r": "Bauyrzhan signed his first certificate without looking. Arman split the envelope in two.",
       "so": "The contractor did not offer money; you asked for it. And it was you who dragged Bauyrzhan in."
      },
      "1": {
       "t": "Say “It’s up to you” and leave",
       "say": "It’s up to you. I’m in a hurry.",
       "rw": "Bauyrzhan",
       "re": "All right, brother...",
       "r": "Bauyrzhan was left standing in the corridor with the certificate in his hands.",
       "so": "Bauyrzhan could not stand up to them alone. The kindergarten opened with a damp roof."
      },
      "2": {
       "t": "Go and inspect the kindergarten together",
       "say": "Come on, let’s go up on the roof together. Never sign for what you haven’t seen.",
       "rw": "Bauyrzhan",
       "re": "That’s just what I wanted to hear.",
       "r": "They found two holes in the roof. Bauyrzhan sent the certificate back.",
       "so": "The kindergarten roof was redone. You became an example for Bauyrzhan."
      }
     }
    },
    "3a": {
     "year": "October 2033",
     "place": "Aruzhan’s classroom",
     "lines": {
      "0": {
       "who": "Aruzhan",
       "t": "Arman, water’s dripping from our classroom ceiling. The teacher put a bucket under it."
      },
      "1": {
       "who": "Arman",
       "t": "How long has it been dripping?"
      },
      "2": {
       "who": "Aruzhan",
       "t": "You’re an engineer. Isn’t it dangerous?"
      }
     },
     "look": {
      "0": {
       "name": "Aruzhan’s desk",
       "t": "Drops of water on the desk. The notebook pages have swollen."
      }
     },
     "acts": {
      "0": {
       "t": "Order the classroom closed at once",
       "r": "The notice went out that night. By morning the classroom door was locked.",
       "so": "The classroom was closed seven days before the collapse. That lock kept twenty-four children safe.",
       "say": "Yes, it’s dangerous. We’re closing this room today.",
       "rw": "Aruzhan",
       "re": "Where will we have lessons?"
      },
      "1": {
       "t": "Answer “I’ll look tomorrow”",
       "r": "The next day there was new work. The day after that, something else.",
       "so": "After your “I’ll look tomorrow”, Aruzhan sat in that classroom for seven more days.",
       "say": "I’ll take a look tomorrow.",
       "rw": "Aruzhan",
       "re": "Promise, Arman?"
      },
      "2": {
       "t": "Sign the logbook: “No danger”",
       "r": "Aruzhan believed her brother. She sat down at her desk again.",
       "so": "The entry “No danger” was made seven days before the roof collapsed.",
       "say": "There’s no danger. I’ll sign it now.",
       "rw": "Aruzhan",
       "re": "If you say so, I believe you."
      }
     }
    },
    "3b": {
     "year": "October 2033",
     "place": "The office at night",
     "lines": {
      "0": {
       "who": "Aruzhan",
       "t": "Arman, water’s dripping from our classroom ceiling. The teacher put a bucket under it."
      },
      "1": {
       "who": "Arman",
       "t": "Sit further away from there."
      },
      "2": {
       "who": "Boss",
       "t": "Write “No defects” in the logbook. We’ll see after New Year."
      }
     },
     "look": {
      "0": {
       "name": "Aruzhan’s photo",
       "t": "A bucket, water on the desk, a yellow stain on the ceiling. It is shaped like the Caspian Sea."
      }
     },
     "acts": {
      "0": {
       "t": "Answer “I’ll look tomorrow”",
       "r": "The next day there was new work. The day after that, something else.",
       "so": "After your message “I’ll look tomorrow”, Aruzhan sat in that classroom for seven more days.",
       "say": "I’ll look tomorrow, Aruzhan.",
       "rw": "Aruzhan",
       "re": "All right."
      },
      "1": {
       "t": "Write an order to close the classroom",
       "r": "The notice went out that night. By morning the classroom door was locked.",
       "so": "You were in time after all. The locked door kept twenty-four children safe.",
       "say": "The classroom must be closed. I’m sending the notice now.",
       "rw": "Boss",
       "re": "Who asked you?!"
      },
      "2": {
       "t": "Write “No defects” in the logbook",
       "r": "Two words were written down. Outside, the rain grew heavier.",
       "so": "The entry “No defects” was made seven days before the roof collapsed.",
       "say": "I’ve written “No defects”.",
       "rw": "Boss",
       "re": "Good. Now go home."
      }
     }
    },
    "4a": {
     "year": "October 2033",
     "place": "Collapsed classroom",
     "lines": {
      "0": {
       "t": "The roof collapsed in the night. The room had been closed in advance, so no one was inside."
      },
      "1": {
       "who": "Boss",
       "t": "We all say the same thing: “There was a strong wind.” Understood?"
      },
      "2": {
       "who": "Arman",
       "t": "But there was no wind."
      }
     },
     "look": {
      "0": {
       "name": "Aruzhan’s desk",
       "t": "A chunk of concrete landed right on the chair."
      }
     },
     "acts": {
      "0": {
       "t": "Say it openly: “Not the wind, a false certificate”",
       "r": "For a moment the parents fell silent. Then they all began to speak at once.",
       "so": "What you said in front of the parents could no longer be hidden.",
       "say": "It wasn’t the wind. It was a false certificate!",
       "rw": "Boss",
       "re": "Be quiet!"
      },
      "1": {
       "t": "Resign",
       "r": "Arman gave the boss his pass and left.",
       "so": "For two weeks everyone blamed the wind. The investigators had to look for the truth without you.",
       "say": "I won’t be part of this lie. I’m resigning.",
       "rw": "Boss",
       "re": "Go, if you want. But keep quiet."
      },
      "2": {
       "t": "Sign the report: “Strong wind”",
       "r": "The weather that night had been calm. The report did not say so.",
       "so": "The weather service confirmed there had been no wind that night. Your signature is on the report.",
       "say": "Understood. I’ll write that it was the wind.",
       "rw": "Boss",
       "re": "Here, sign this."
      }
     }
    },
    "4b": {
     "year": "October 2033",
     "place": "Collapsed classroom",
     "lines": {
      "0": {
       "t": "The roof collapsed in the morning, ten minutes before the bell. There was no one in the classroom yet."
      },
      "1": {
       "who": "Aruzhan",
       "t": "Arman, that’s my desk over there. Did you know?"
      },
      "2": {
       "who": "Arman",
       "t": "Aruzhan... Are you all right?"
      }
     },
     "look": {
      "0": {
       "name": "Aruzhan’s desk",
       "t": "A chunk of concrete landed right on the chair."
      }
     },
     "acts": {
      "0": {
       "t": "Tell Aruzhan the truth",
       "r": "Aruzhan did not let go of her brother’s hand.",
       "so": "Aruzhan told you: “Tell everyone.” Those words changed everything.",
       "say": "I knew. I should have said something. Forgive me.",
       "rw": "Aruzhan",
       "re": "Will you tell everyone now?"
      },
      "1": {
       "t": "Lower your eyes and say nothing",
       "r": "Aruzhan worked out the answer for herself.",
       "so": "Aruzhan took your silence as an answer too.",
       "say": "What can I say to her?",
       "rw": "Aruzhan",
       "re": "I understand, Arman."
      },
      "2": {
       "t": "Tell her it was a natural disaster",
       "r": "Aruzhan nodded. But she did not look him in the eye.",
       "so": "Aruzhan repeated your words to her teacher. Later she was as ashamed as if the lie had been hers.",
       "say": "It was a natural disaster. It’s no one’s fault.",
       "rw": "Aruzhan",
       "re": "Okay..."
      }
     }
    },
    "5a": {
     "year": "November 2033",
     "place": "Investigator’s office",
     "lines": {
      "0": {
       "who": "Investigator",
       "t": "The contractor says the certificate was correct. What did you see?"
      },
      "1": {
       "who": "Arman",
       "t": "I saw that wall."
      },
      "2": {
       "who": "Investigator",
       "t": "If you made a mistake as well, now is the time to say so."
      }
     },
     "look": {
      "0": {
       "name": "Collapsed roof",
       "t": "There are no steel bars inside the broken concrete. The photo shows it clearly."
      }
     },
     "acts": {
      "0": {
       "t": "Hand over the photo and papers, tell everything",
       "r": "Arman opened the folder. The photo of the wall was on the first page.",
       "so": "Three schools were rechecked because of your evidence.",
       "say": "I have the photo and the documents. I’ll tell you everything.",
       "rw": "Investigator",
       "re": "The photo even shows the date."
      },
      "1": {
       "t": "Dodge: “I’m only an engineer”",
       "r": "The investigator slid the photo across the desk towards him.",
       "so": "Aruzhan answered the question you dodged. She had already told them everything.",
       "say": "I’m only an engineer.",
       "rw": "Investigator",
       "re": "But it’s the engineer who signs the certificate."
      },
      "2": {
       "t": "Persuade your boss to tell the truth too",
       "say": "Let me call my boss. He should tell you himself.",
       "rw": "Investigator",
       "re": "If he comes, it’ll be easier for him too.",
       "r": "The boss came towards evening. He told them himself who had rushed the certificate.",
       "so": "Your boss trusted you. After his statement, all the contractor’s sites were inspected.",
       "won": "The boss confessed as well. It was Arman who persuaded him."
      }
     }
    },
    "5b": {
     "year": "November 2033",
     "place": "The office at night",
     "lines": {
      "0": {
       "who": "Boss",
       "t": "Destroy the archive. No documents, no one to blame."
      },
      "1": {
       "who": "Arman",
       "t": "But everything is recorded there."
      },
      "2": {
       "t": "Aruzhan’s drawing lies on the desk: “My school.”"
      }
     },
     "look": {
      "0": {
       "name": "A child’s drawing",
       "t": "“My school.” The roof is red. A smiling sun shines above it."
      }
     },
     "acts": {
      "0": {
       "t": "Call 1424 and tell everything",
       "r": "Arman spoke for an hour. Not a single file in the archive was deleted.",
       "so": "Instead of destroying the archive, you reported it. The documents of three schools survived.",
       "say": "My name is Arman. I want to tell you about this school, and about myself too.",
       "rw": "Operator",
       "re": "I’m listening, Arman."
      },
      "1": {
       "t": "Destroy the archive",
       "r": "The files were gone. Arman forgot about the copy on the server.",
       "so": "The archive was restored from the server within an hour. It also shows who deleted it.",
       "say": "I’m deleting it.",
       "rw": "Boss",
       "re": "Hurry up."
      },
      "2": {
       "t": "Say nothing and leave",
       "r": "The door closed. The boss switched on the computer himself.",
       "so": "Because you kept quiet, the same contractor started work on yet another school.",
       "say": "I’m leaving. Do as you like.",
       "rw": "Boss",
       "re": "Go, then. I’ll delete it myself."
      },
      "3": {
       "t": "Persuade your boss to come and confess together",
       "say": "I won’t delete it. Come on, let’s tell them together.",
       "rw": "Boss",
       "re": "I can’t bear to look at that drawing... Let’s go.",
       "r": "That night they went to the investigator together. The archive stayed intact.",
       "so": "Your boss trusted you. After his statement, all the contractor’s sites were inspected.",
       "won": "The boss confessed as well. It was Arman who persuaded him."
      }
     }
    }
   },
   "ends": {
    "clean": {
     "title": "A New Roof",
     "role": "Witness",
     "lines": {
      "0": {
       "t": "The contractor was convicted and repaid the state. The school got a new roof."
      },
      "1": {
       "t": "Arman was asked to inspect every school in the district."
      },
      "2": {
       "who": "Aruzhan",
       "t": "Arman, our classroom is the brightest one now!"
      },
      "3": {
       "who": "Arman",
       "t": "Now it’s light that comes from above, not water."
      }
     }
    },
    "closed": {
     "title": "A Safe Classroom",
     "role": "Engineer",
     "lines": {
      "0": {
       "t": "Arman left his post. He now does calculations for residential buildings."
      },
      "1": {
       "t": "Arman did not give the investigator a full answer. But he was found not to be at fault."
      },
      "2": {
       "t": "Experts established why the roof had collapsed. The contractor was convicted."
      },
      "3": {
       "who": "Aruzhan",
       "t": "Arman, what if there had been children in the room?"
      },
      "4": {
       "who": "Arman",
       "t": "I don’t want to think about it. What matters is that you’re all safe."
      }
     }
    },
    "turn": {
     "title": "A Second Chance",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "Arman left his post. He now works on a building site as an ordinary tradesman."
      },
      "1": {
       "t": "He built the new roof over that classroom with his own hands."
      },
      "2": {
       "who": "Aruzhan",
       "t": "You did the right thing by telling the truth, Arman. But I can’t forget that day."
      },
      "3": {
       "who": "Arman",
       "t": "Neither will I, Aruzhan."
      }
     }
    },
    "scar": {
     "title": "The Unspoken Word",
     "role": "Questioned person",
     "lines": {
      "0": {
       "t": "Arman left his post. But the investigator still called him in about the false certificates."
      },
      "1": {
       "t": "The contractor was convicted. Arman kept his post, but he is no longer trusted with certificates."
      },
      "2": {
       "who": "Aruzhan",
       "t": "Arman, you knew. Why didn’t you tell me?"
      },
      "3": {
       "who": "Arman",
       "t": "I should have told you. I didn’t."
      }
     }
    },
    "fall": {
     "title": "The Iron Door",
     "role": "Defendant",
     "lines": {
      "0": {
       "t": "The court was shown a photo of the collapsed classroom. Arman lowered his eyes."
      },
      "1": {
       "t": "On visiting day no one came. His mother wrote a letter. Aruzhan did not sign it."
      },
      "2": {
       "who": "Arman",
       "t": "It all began with one small “yes”..."
      },
      "3": {
       "t": "In his pocket he keeps a drawing: “My school.”"
      }
     }
    }
   },
   "lead": {
    "who": "Bauyrzhan",
    "good": "Bauyrzhan is now the strictest engineer in the district. He never signs for a building he has not seen.",
    "grey": "In spring the kindergarten roof leaked. Bauyrzhan took the blame alone.",
    "bad": "Bauyrzhan lost his job over a false certificate. The kindergarten was closed for six months."
   },
   "future": {
    "high": "Four buildings have been built to Arman’s designs. All of them stand firm.",
    "mid": "Arman is not yet trusted with big projects. He looks after minor repairs.",
    "low": "Arman is no longer an engineer. He cannot sign a single certificate."
   }
  }
 },
 "cases": {
  "taraz": {
   "city": "Taraz",
   "title": "80,000 tenge for a grant place",
   "t": "A college director took 80,000 tenge to give a grant place to the son of a teacher who worked under him. The court fined the director 2 million tenge and the teacher who paid the bribe 1.2 million tenge. Both were banned for life from public service."
  },
  "aktobe_bribe": {
   "city": "Aktobe",
   "title": "Bribery in education",
   "t": "A head of section at the department that monitors the quality of education, two school principals and an employee who acted as a go-between were convicted. The person who took the bribes was fined 7,000,200 tenge, those who paid them 1,050,000 and 750,000 tenge, and the go-between 500,000 tenge."
  },
  "shymkent": {
   "city": "Shymkent",
   "title": "Students on paper only",
   "t": "The founder and staff of two colleges used forged orders to list fee-paying students as state-funded ones. The state lost about 1.4 billion tenge. The founder was sentenced to 10 years in prison, the others to terms of 4 to 6.5 years."
  },
  "astana": {
   "city": "Astana",
   "title": "The 10,000 tenge a police officer refused",
   "t": "A driver tried to give a traffic police officer a 10,000 tenge bribe. The officer refused. The court fined the driver 112,500 tenge and banned him for life from public service."
  },
  "aktobe_fraud": {
   "city": "Aktobe",
   "title": "A promise of a school place",
   "t": "A teacher at a tutoring centre promised two people help getting into a school without the entrance competition and took 3.2 million tenge in total. He admitted guilt and repaid the damage in full. The court imposed 3 years of restricted liberty."
  },
  "almaty": {
   "city": "Almaty Region",
   "year": "2020 contract",
   "title": "The repairs that were never done",
   "t": "During major repairs at two schools, the head of a construction company left part of the work undone and drew up false completion certificates. The company was unlawfully paid 57.5 million tenge. The court found him guilty. The damage was repaid in full."
  }
 },
 "credits": {
  "0": "This is a work of fiction. The characters, institutions and events are invented.",
  "1": "The real cases come from the public press. The names of those convicted are not given.",
  "2": "The laws are quoted verbatim from official texts. New wording of Articles 366 and 367 of the Penal Code takes effect on 1 January 2027.",
  "3": "The code, first draft of the script, translation and sound were made with Claude, and the artwork with ChatGPT, Gemini and Canva, all artificial intelligence tools. The team checked and corrected the Kazakh text.",
  "4": "Report corruption: 1424 (free of charge) or eOtinish.kz"
 }
};
window.EXTRA = {"Алдыңғы кейіпкер": "Previous character", "Келесі кейіпкер": "Next character", "Телефоннан ойна": "Play on your phone", "Ойынды телефоннан аш": "Open the game on your phone", "Интернетсіз де ашылады": "Saved: the game opens without internet", "Интернетсіз ашу үшін сақталуда:": "Saving for play without internet:"};
/* Official English text from adilet.zan.kz. */
window.LAWS = {
 "p24": {
  "doc": "Penal Code of the Republic of Kazakhstan",
  "url": "https://adilet.zan.kz/eng/docs/K1400000226",
  "title": "Article 24. Preparation for crime and attempt to commit crime",
  "text": [
   "3. An attempt to commit crime shall be recognized as an action (inaction), committed with direct intent, immediately directed to commission of a crime, if upon that a crime was not carried out for circumstances beyond the control of person.",
   "4. A criminal responsibility occurs for attempt to commit crime of average gravity, grievous or especially grave crime, as well as for attempt to the crime of terrorism."
  ]
 },
 "p26": {
  "doc": "Penal Code of the Republic of Kazakhstan",
  "url": "https://adilet.zan.kz/eng/docs/K1400000226",
  "title": "Article 26. Voluntary refusal from criminal offense",
  "text": [
   "1. A voluntary refusal from criminal offense shall be recognized as termination of actions of preparation or termination of the action (inaction) by person, immediately directed to commission of this action, if the person realized the possibility of bringing it to the end. A person shall not be subject to a criminal responsibility for criminal offense, if he (she) voluntary and finally refused from bringing this action to the end."
  ]
 },
 "p190": {
  "doc": "Penal Code of the Republic of Kazakhstan",
  "url": "https://adilet.zan.kz/eng/docs/K1400000226",
  "title": "Article 190. Fraud",
  "text": [
   "1. Fraud, in other words theft of another’s property or acquisition of right to another’s property by false pretenses or abuse of trust, -",
   "shall be punished by a fine in the amount of up to one thousand monthly calculation indices or corrective labors in the same amount, or community services for a term of up to six hundred hours, or restriction of liberty for a term of up to two years, or deprivation of liberty for the same term, with confiscation of property."
  ]
 },
 "p366": {
  "doc": "Penal Code of the Republic of Kazakhstan",
  "url": "https://adilet.zan.kz/eng/docs/K1400000226",
  "title": "Article 366. Acceptance of a bribe",
  "text": [
   "1. Acceptance of a bribe in the form of money, securities, other property, right to property, property benefits for themselves or other persons, by person, authorized to exercise the state functions, or person, equated to him (her), or person, holding responsible state position, or civil servant, as well as civil servant of foreign state or international organization personally or through the intermediary, for the actions (omission) for the benefit of briber or persons represented by him (her), if such actions (omission) are included in the official powers of this person, or it may promote to such actions (omission) by virtue of official position, as well as for general wardship or connivance –",
   "shall be punished by a fine in the amount from twenty to fifty times the amount of bribe or by deprivation of liberty for a term up to five years with confiscation of property, with life deprivation of the right to occupy certain positions or engage in certain activity."
  ]
 },
 "p367": {
  "doc": "Penal Code of the Republic of Kazakhstan",
  "url": "https://adilet.zan.kz/eng/docs/K1400000226",
  "title": "Article 367. Giving bribe",
  "text": [
   "1. Giving a bribe to person, authorized to exercise the state functions, or person, equated to him (her), or person, holding responsible state position, or civil servant, as well as civil servant of foreign state or international organization personally or through the intermediary –",
   "is punishable by a fine in the amount of twenty to thirty times the amount of a bribe or imprisonment for up to five years, with confiscation of property, with lifelong deprivation of the right to hold certain positions or engage in certain activities."
  ]
 },
 "p367e": {
  "doc": "Penal Code of the Republic of Kazakhstan",
  "url": "https://adilet.zan.kz/eng/docs/K1400000226",
  "title": "Article 367. Giving bribe",
  "text": [
   "2. A person, who has given a bribe shall be released from criminal responsibility, if in relation of him (her) extortion of a bribe was on the part of person, specified in first part of this Article 366 of this Code, or if this person voluntary reported on giving a bribe to the law enforcement or special state body of bribery."
  ]
 },
 "p368": {
  "doc": "Penal Code of the Republic of Kazakhstan",
  "url": "https://adilet.zan.kz/eng/docs/K1400000226",
  "title": "Article 368. Mediation in bribery",
  "text": [
   "1. Mediation in bribery, that is, facilitating the bribe-taker and the bribe-giver in reaching or implementing an agreement between them regarding the receipt and giving of a bribe, –",
   "shall be punished by a fine in the amount of ten to twenty times the amount of a bribe or deprivation of liberty for up to three years, with confiscation of property, with lifelong deprivation of the right to hold certain positions or engage in certain activities."
  ]
 },
 "p369": {
  "doc": "Penal Code of the Republic of Kazakhstan",
  "url": "https://adilet.zan.kz/eng/docs/K1400000226",
  "title": "Article 369. Forgery by an official",
  "text": [
   "1. Official forgery, that is, the entry by a person authorized to perform state functions, or a person equated thereto, or an official, of knowingly false information in official documents or making corrections to these documents, distorting their actual content, or issuance of knowingly false or forged documents, if these actions are committed for the purpose of deriving benefits and advantages for themselves, other persons, or organizations, or causing harm to other persons or organizations, –",
   "shall be punished by a fine in the amount of up to two thousand monthly calculation indices or correctional labor in the same amount, or community service for a term of up to six hundred hours, or restriction of liberty for a term of up to two years, or deprivation of liberty for the same term, with confiscation of property, with lifelong deprivation of the right to hold certain positions or engage in certain activities."
  ]
 },
 "z15": {
  "doc": "Law of the Republic of Kazakhstan “On combating corruption”",
  "url": "https://adilet.zan.kz/eng/docs/Z1500000410",
  "title": "Article 15. Conflict of interest",
  "text": [
   "3. The persons specified in paragraph 1 of this article are obliged to notify in writing the direct supervisor or the management of an organization they work for, of a conflict of interest or its possible emergence, as soon as they become aware of it."
  ]
 },
 "z24": {
  "doc": "Law of the Republic of Kazakhstan “On combating corruption”",
  "url": "https://adilet.zan.kz/eng/docs/Z1500000410",
  "title": "Article 24. Reporting corruption offences",
  "text": [
   "1. A person holding a responsible public position, a person authorized to perform public functions, a person equated to persons authorized to perform public functions, an official who has information about a corruption offense that is being prepared, committed or committed, must immediately inform the higher-level head and (or) the management of the state body about this in writing, the organization or entity of the quasi-public sector, of which he/she is an employee, and (or) authorized state bodies.",
   "Other individuals shall have the right to report an impending, committing or committed corruption offense to the persons and bodies specified in part one of this paragraph."
  ]
 },
 "z24f": {
  "doc": "Law of the Republic of Kazakhstan “On combating corruption”",
  "url": "https://adilet.zan.kz/eng/docs/Z1500000410",
  "title": "Article 24. Reporting corruption offences",
  "text": [
   "The provisions of the first part of this paragraph shall not apply to individuals who have reported deliberately false information about the fact of a corruption offense, who shall be liable established by the Laws of the Republic of Kazakhstan."
  ]
 },
 "z24q": {
  "doc": "Law of the Republic of Kazakhstan “On combating corruption”",
  "url": "https://adilet.zan.kz/eng/docs/Z1500000410",
  "title": "Article 24. Reporting corruption offences",
  "text": [
   "3. The person who reported the fact of a corruption offense or otherwise provided assistance in combating corruption shall be protected by the State in accordance with the Criminal Procedure Code of the Republic of Kazakhstan, the Labour Code of the Republic of Kazakhstan, the Law of the Republic of Kazakhstan \"On State Protection of Persons involved in Criminal Proceedings\" and this Law and shall be encouraged in accordance with the procedure determined by the authorized body for combating corruption."
  ]
 }
};
