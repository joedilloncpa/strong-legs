export interface Challenge {
  id: string;
  title: string;
  description: string;
  instruction: string;
  durationSeconds: number;
  emoji: string;
  tip: string;
}

export interface Day {
  day: number;
  title: string;
  week: number;
  challenges: Challenge[];
  unlockMessage: string;
}

const program: Day[] = [
  // ===== WEEK 1: "Rookie Stander" =====
  {
    day: 1,
    week: 1,
    title: "First Steps!",
    unlockMessage: "Welcome, hero! Your adventure begins today!",
    challenges: [
      {
        id: "w1d1c1",
        title: "Tall Tree",
        description: "Stand up tall like a big strong tree with your feet apart.",
        instruction:
          "Stand near the couch or table (but don't touch it!). Put your feet shoulder-width apart, hands on your hips, and stand as tall as you can. Pretend you're a tree with roots going deep into the ground!",
        durationSeconds: 30,
        emoji: "🌳",
        tip: "The couch is right there if you need it, but try your best not to touch it!",
      },
      {
        id: "w1d1c2",
        title: "March It Out",
        description: "March in place like a soldier!",
        instruction:
          "Stand near the wall and march in place, lifting your knees up high! Count each step. Try to keep your body straight and tall while marching.",
        durationSeconds: 30,
        emoji: "🪖",
        tip: "Lift those knees up high! The wall is there if you wobble.",
      },
    ],
  },
  {
    day: 2,
    week: 1,
    title: "Getting Taller",
    unlockMessage: "Day 2! You're already doing great!",
    challenges: [
      {
        id: "w1d2c1",
        title: "Tall Tree",
        description: "Stand tall like a tree — a little longer this time!",
        instruction:
          "Feet shoulder-width apart, hands on hips. Stand near the couch but don't lean on it. Stand tall and strong like the mightiest tree in the forest!",
        durationSeconds: 45,
        emoji: "🌳",
        tip: "You did 30 seconds yesterday. Can you do 45 today? I bet you can!",
      },
      {
        id: "w1d2c2",
        title: "Tippy Toes",
        description: "Rise up on your tippy toes and hold it!",
        instruction:
          "Stand near the wall. Push up onto your tippy toes and try to hold it. If you wobble, touch the wall for a moment, then let go again!",
        durationSeconds: 15,
        emoji: "🩰",
        tip: "It's okay to touch the wall! Try to let go for a few seconds at a time.",
      },
    ],
  },
  {
    day: 3,
    week: 1,
    title: "Strong Stance",
    unlockMessage: "3 days in a row! You're a champion!",
    challenges: [
      {
        id: "w1d3c1",
        title: "Tall Tree",
        description: "Stand tall — you're getting so strong!",
        instruction:
          "Stand near the couch with feet apart. Hands on hips. Stand tall and proud! Don't touch the couch!",
        durationSeconds: 60,
        emoji: "🌳",
        tip: "One whole minute! You've got this, strong legs!",
      },
      {
        id: "w1d3c2",
        title: "Heel Raises",
        description: "Go up and down on your toes!",
        instruction:
          "Stand near the wall. Rise up on your toes, then slowly come back down. Do this over and over! Try not to hold the wall unless you need to.",
        durationSeconds: 30,
        emoji: "⬆️",
        tip: "Go slow — that's what makes your legs super strong!",
      },
      {
        id: "w1d3c3",
        title: "Freeze Dance",
        description: "Dance, then FREEZE when the time runs out!",
        instruction:
          "Dance around near the couch for the whole time. When the timer ends, FREEZE and hold perfectly still for 5 seconds! No leaning!",
        durationSeconds: 30,
        emoji: "🕺",
        tip: "The freezing part is the challenge! Can you stay totally still?",
      },
    ],
  },
  {
    day: 4,
    week: 1,
    title: "Balance Begins",
    unlockMessage: "Day 4 — halfway through the first week!",
    challenges: [
      {
        id: "w1d4c1",
        title: "Tall Tree",
        description: "A tall, strong, mighty tree!",
        instruction:
          "Feet together this time (not apart!). Stand near the table. Hands on hips. Stand tall without touching the table!",
        durationSeconds: 45,
        emoji: "🌳",
        tip: "Feet together is harder! But you're getting stronger every day.",
      },
      {
        id: "w1d4c2",
        title: "Flamingo Try",
        description: "Try standing on one foot — hold the wall if you need to!",
        instruction:
          "Stand next to the wall. Lift one foot off the ground just a tiny bit. Hold the wall if you need to, but try to let go for a second or two!",
        durationSeconds: 20,
        emoji: "🦩",
        tip: "Even 2 seconds without holding the wall is AMAZING!",
      },
      {
        id: "w1d4c3",
        title: "Flamingo Try (Other Foot)",
        description: "Now try the other foot!",
        instruction:
          "Same thing, other foot! Stand next to the wall, lift one foot, and try to balance. Use the wall when you need to.",
        durationSeconds: 20,
        emoji: "🦩",
        tip: "One side might be easier than the other — that's totally normal!",
      },
    ],
  },
  {
    day: 5,
    week: 1,
    title: "Stronger Every Day",
    unlockMessage: "Day 5! Your legs are getting super strong!",
    challenges: [
      {
        id: "w1d5c1",
        title: "Tall Tree",
        description: "Stand tall, feet together, for 1 whole minute!",
        instruction:
          "Stand near the couch. Feet together. Hands on hips. Stand strong and tall for a whole minute. No leaning on the couch!",
        durationSeconds: 60,
        emoji: "🌳",
        tip: "Think about your roots going deep into the ground!",
      },
      {
        id: "w1d5c2",
        title: "Slow Squats",
        description: "Bend your knees slowly, then stand back up!",
        instruction:
          "Stand near the table. Slowly bend your knees like you're sitting in an invisible chair, then stand back up. Go slow! Do this for the whole time.",
        durationSeconds: 30,
        emoji: "🏋️",
        tip: "Don't go too low — just a little bend is great! This builds super strong legs.",
      },
      {
        id: "w1d5c3",
        title: "Tippy Toes Hold",
        description: "Rise up and hold those tippy toes!",
        instruction:
          "Stand near the wall. Go up on tippy toes and try to hold. If you wobble, touch the wall quickly, then let go again.",
        durationSeconds: 20,
        emoji: "🩰",
        tip: "Each time you hold a little longer, your legs get a little stronger!",
      },
    ],
  },
  {
    day: 6,
    week: 1,
    title: "Weekend Warrior",
    unlockMessage: "Almost done with Week 1! So proud of you!",
    challenges: [
      {
        id: "w1d6c1",
        title: "Tall Tree Power",
        description: "Stand tall for 90 seconds!",
        instruction:
          "Stand near the couch. Feet together. Arms out to the sides like branches. Stand strong for 90 seconds!",
        durationSeconds: 90,
        emoji: "🌳",
        tip: "Arms out helps with balance! You're a mighty oak tree!",
      },
      {
        id: "w1d6c2",
        title: "Flamingo",
        description: "One foot balance — try to let go of the wall!",
        instruction:
          "Stand next to the wall. Lift one foot. Try holding the wall with just one finger, then try to let go!",
        durationSeconds: 15,
        emoji: "🦩",
        tip: "One finger on the wall is a great step! Then try no fingers!",
      },
      {
        id: "w1d6c3",
        title: "Flamingo (Other Side)",
        description: "Other foot! Try to beat your record!",
        instruction:
          "Switch feet! Lift the other foot and balance next to the wall. Try to let go!",
        durationSeconds: 15,
        emoji: "🦩",
        tip: "You're building balance muscles right now!",
      },
    ],
  },
  {
    day: 7,
    week: 1,
    title: "Week 1 Finale!",
    unlockMessage: "LAST DAY of Week 1! Let's show off those strong legs!",
    challenges: [
      {
        id: "w1d7c1",
        title: "Mighty Tree",
        description: "Stand tall for 2 full minutes!",
        instruction:
          "Stand near the couch. Feet together. Hands on hips. 2 whole minutes of standing strong! You've been training all week for this!",
        durationSeconds: 120,
        emoji: "🌲",
        tip: "2 minutes! That's incredible! Think strong thoughts!",
      },
      {
        id: "w1d7c2",
        title: "Flamingo Challenge",
        description: "Balance on each foot!",
        instruction:
          "Stand next to the wall. Balance on one foot for as long as you can. Then switch! The wall is there for safety.",
        durationSeconds: 20,
        emoji: "🦩",
        tip: "Try to beat your best from yesterday!",
      },
      {
        id: "w1d7c3",
        title: "Victory March",
        description: "March strong to celebrate!",
        instruction:
          "March in place with high knees! You're celebrating finishing Week 1! Stand tall and march proud!",
        durationSeconds: 45,
        emoji: "🎉",
        tip: "You finished WEEK 1! That's AMAZING!",
      },
    ],
  },

  // ===== WEEK 2: "Balance Builder" =====
  {
    day: 8,
    week: 2,
    title: "New Week, New Powers!",
    unlockMessage:
      "Welcome to Week 2 — Balance Builder! Your legs are already so much stronger!",
    challenges: [
      {
        id: "w2d1c1",
        title: "Rock Solid",
        description: "Stand with feet together for 2 minutes. No wobbles!",
        instruction:
          "Stand near the table. Feet together, arms at your sides. Stand as still as a rock! The table is there, but you don't need it!",
        durationSeconds: 120,
        emoji: "🪨",
        tip: "Last week you built up to this. Now it's your warm-up!",
      },
      {
        id: "w2d1c2",
        title: "Tightrope Walker",
        description: "Stand with one foot right in front of the other!",
        instruction:
          "Stand near the wall. Put one foot directly in front of the other, heel touching toe. Try to balance! Use the wall if you need to.",
        durationSeconds: 20,
        emoji: "🎪",
        tip: "This is called 'tandem stance' — circus performers do this!",
      },
      {
        id: "w2d1c3",
        title: "Flamingo Hold",
        description: "One foot balance — aim for 10 seconds without the wall!",
        instruction:
          "Stand next to the wall. Lift one foot and try to hold for 10 seconds without touching the wall. Then switch feet!",
        durationSeconds: 20,
        emoji: "🦩",
        tip: "Focus your eyes on one spot — it helps with balance!",
      },
    ],
  },
  {
    day: 9,
    week: 2,
    title: "Eyes on the Prize",
    unlockMessage: "Day 9! Your balance is getting awesome!",
    challenges: [
      {
        id: "w2d2c1",
        title: "Statue",
        description: "Stand perfectly still — like a statue in a museum!",
        instruction:
          "Stand near the couch. Feet together. Arms in any pose you want — pretend you're a statue! Don't move at all!",
        durationSeconds: 90,
        emoji: "🗿",
        tip: "Pick a cool statue pose! The sillier the better — just don't move!",
      },
      {
        id: "w2d2c2",
        title: "Tightrope Walker",
        description: "Heel-to-toe stance — a bit longer!",
        instruction:
          "One foot in front of the other near the wall. Try to hold it without touching the wall!",
        durationSeconds: 30,
        emoji: "🎪",
        tip: "Keep your eyes on a spot across the room!",
      },
      {
        id: "w2d2c3",
        title: "Airplane",
        description: "Stand on one foot with arms out like an airplane!",
        instruction:
          "Stand near the wall. Lift one foot and spread your arms out like airplane wings. Lean forward a tiny bit. Hold it!",
        durationSeconds: 15,
        emoji: "✈️",
        tip: "Pretend you're flying! The wall is your airport if you need to land.",
      },
    ],
  },
  {
    day: 10,
    week: 2,
    title: "Power Legs",
    unlockMessage: "Day 10 — double digits! Your legs are POWER legs now!",
    challenges: [
      {
        id: "w2d3c1",
        title: "Rock Solid",
        description: "Stand still for 2.5 minutes!",
        instruction:
          "Stand near the table. Feet together. Hands on hips. Still as a rock for 2 and a half minutes!",
        durationSeconds: 150,
        emoji: "🪨",
        tip: "You're halfway to the 5-minute goal! So strong!",
      },
      {
        id: "w2d3c2",
        title: "Slow-Mo Squats",
        description: "Super slow squats — the slower the stronger!",
        instruction:
          "Stand near the table. Bend your knees very slowly (count to 3 going down), then stand up very slowly (count to 3 going up). Repeat!",
        durationSeconds: 45,
        emoji: "🏋️",
        tip: "Slow squats build the strongest legs! Go as slow as you can.",
      },
      {
        id: "w2d3c3",
        title: "Flamingo Pro",
        description: "Balance on each foot for 15 seconds!",
        instruction:
          "Stand next to the wall. Balance on one foot for 15 seconds. Then switch! Try not to touch the wall!",
        durationSeconds: 20,
        emoji: "🦩",
        tip: "15 seconds is amazing! You're becoming a flamingo master!",
      },
    ],
  },
  {
    day: 11,
    week: 2,
    title: "Challenge Day!",
    unlockMessage: "It's challenge day! Show those legs who's boss!",
    challenges: [
      {
        id: "w2d4c1",
        title: "Mighty Mountain",
        description: "Stand for 3 minutes!",
        instruction:
          "Stand near the couch. Feet together. Arms down. Stand like a mighty mountain for 3 whole minutes! Mountains don't wobble!",
        durationSeconds: 180,
        emoji: "🏔️",
        tip: "3 minutes! You would NOT have been able to do this 2 weeks ago! So proud!",
      },
      {
        id: "w2d4c2",
        title: "Airplane (Both Sides)",
        description: "Airplane on each foot!",
        instruction:
          "Near the wall — airplane pose on your right foot, then your left foot. Arms out, lean forward, fly!",
        durationSeconds: 20,
        emoji: "✈️",
        tip: "Try each side! Which wing is stronger?",
      },
    ],
  },
  {
    day: 12,
    week: 2,
    title: "Super Balance",
    unlockMessage: "Day 12 — your balance is becoming SUPER!",
    challenges: [
      {
        id: "w2d5c1",
        title: "Rock Solid",
        description: "3 minutes standing strong!",
        instruction:
          "Feet together near the table. Stand still for 3 minutes. No leaning! You're a rock!",
        durationSeconds: 180,
        emoji: "🪨",
        tip: "This is your new normal — 3 minutes of strong standing!",
      },
      {
        id: "w2d5c2",
        title: "Flamingo Master",
        description: "20 seconds on each foot!",
        instruction:
          "Stand next to the wall. Balance on one foot for 20 seconds, then the other for 20 seconds. Try not to use the wall!",
        durationSeconds: 25,
        emoji: "🦩",
        tip: "20 seconds! You're a flamingo MASTER!",
      },
      {
        id: "w2d5c3",
        title: "Tightrope Pro",
        description: "Heel-to-toe for 45 seconds!",
        instruction:
          "Near the wall — one foot in front of the other. Hold for 45 seconds without touching the wall!",
        durationSeconds: 45,
        emoji: "🎪",
        tip: "You could be in the circus with this balance!",
      },
    ],
  },
  {
    day: 13,
    week: 2,
    title: "Almost There!",
    unlockMessage: "Day 13 — almost done with Week 2!",
    challenges: [
      {
        id: "w2d6c1",
        title: "Mountain Warrior",
        description: "3.5 minutes standing!",
        instruction:
          "Stand near the couch. Feet together. Hands on hips. Stand strong like a warrior on top of a mountain for 3.5 minutes!",
        durationSeconds: 210,
        emoji: "⚔️",
        tip: "3.5 minutes! You're so close to the big 5-minute goal!",
      },
      {
        id: "w2d6c2",
        title: "Eyes-Closed Tree",
        description: "Stand with your eyes closed!",
        instruction:
          "Stand near the wall with feet apart. Close your eyes and try to stand still! This is HARD — open your eyes and grab the wall if you need to!",
        durationSeconds: 15,
        emoji: "😌",
        tip: "Closing your eyes makes it super hard! Even 5 seconds is great!",
      },
      {
        id: "w2d6c3",
        title: "Flamingo Master",
        description: "25 seconds each foot!",
        instruction:
          "Near the wall. One foot up, 25 seconds. Switch! Try your hardest!",
        durationSeconds: 30,
        emoji: "🦩",
        tip: "You're getting SO close to 30 seconds!",
      },
    ],
  },
  {
    day: 14,
    week: 2,
    title: "Week 2 Finale!",
    unlockMessage:
      "WEEK 2 FINALE! You've been training for 2 whole weeks! AMAZING!",
    challenges: [
      {
        id: "w2d7c1",
        title: "Mountain King",
        description: "4 minutes standing!",
        instruction:
          "Stand near the table. Feet together. Arms at sides. 4 solid minutes! You're the king of the mountain!",
        durationSeconds: 240,
        emoji: "👑",
        tip: "4 MINUTES! Just 1 more minute and you'll hit the big goal!",
      },
      {
        id: "w2d7c2",
        title: "One-Leg Hero",
        description: "30 seconds on each foot!",
        instruction:
          "Near the wall. Left foot balance for 30 seconds, then right foot for 30 seconds. You're a one-leg hero!",
        durationSeconds: 35,
        emoji: "🦸",
        tip: "30 seconds per foot! That's INCREDIBLE progress!",
      },
      {
        id: "w2d7c3",
        title: "Victory Dance",
        description: "Celebrate Week 2!",
        instruction:
          "Dance it out! Celebrate finishing 2 whole weeks! Then freeze at the end and hold your best pose!",
        durationSeconds: 30,
        emoji: "🎊",
        tip: "YOU FINISHED WEEK 2! Dance like a champion!",
      },
    ],
  },

  // ===== WEEK 3: "Strength Champion" =====
  {
    day: 15,
    week: 3,
    title: "Champion Training!",
    unlockMessage:
      "Week 3 — Strength Champion! You're training like a real champion now!",
    challenges: [
      {
        id: "w3d1c1",
        title: "Iron Statue",
        description: "Stand for 4 minutes without moving!",
        instruction:
          "Stand near the couch. Feet together. Pick a cool pose and hold it for 4 minutes! You're made of iron — you don't wobble!",
        durationSeconds: 240,
        emoji: "🗽",
        tip: "4 minutes is your new standard. You've come SO far!",
      },
      {
        id: "w3d1c2",
        title: "Flamingo Champion",
        description: "30 seconds each foot — no wall!",
        instruction:
          "Stand NEAR the wall (for safety) but try not to touch it at all! 30 seconds on each foot!",
        durationSeconds: 35,
        emoji: "🏆",
        tip: "The wall is there for safety, but you probably don't need it!",
      },
      {
        id: "w3d1c3",
        title: "Eyes Closed Balance",
        description: "Close your eyes and stand still!",
        instruction:
          "Near the wall. Feet together. Close your eyes and stand still. Grab the wall if you need to!",
        durationSeconds: 20,
        emoji: "😌",
        tip: "Try to go longer each time! This builds incredible balance.",
      },
    ],
  },
  {
    day: 16,
    week: 3,
    title: "Pillow Power",
    unlockMessage: "Time for a new challenge — the PILLOW CHALLENGE!",
    challenges: [
      {
        id: "w3d2c1",
        title: "Rock Solid",
        description: "4-minute strong stand!",
        instruction:
          "Near the table. Feet together. 4 minutes of strong, solid standing. This is your warm-up now!",
        durationSeconds: 240,
        emoji: "🪨",
        tip: "4 minutes is your warm-up — that's how strong you are!",
      },
      {
        id: "w3d2c2",
        title: "Pillow Balance",
        description: "Stand on a pillow!",
        instruction:
          "Put a couch pillow on the floor near the wall. Stand on it with both feet! The squishy surface makes your legs work extra hard!",
        durationSeconds: 30,
        emoji: "🛋️",
        tip: "Standing on a pillow is wobbly — that's the point! Your legs learn to stabilize!",
      },
      {
        id: "w3d2c3",
        title: "Power Squats",
        description: "10 slow squats in a row!",
        instruction:
          "Near the table. Do 10 slow squats — down for 3 counts, up for 3 counts. These give you POWER legs!",
        durationSeconds: 60,
        emoji: "💪",
        tip: "Slow and steady! Don't rush — the slower, the stronger!",
      },
    ],
  },
  {
    day: 17,
    week: 3,
    title: "Balance Boss",
    unlockMessage: "Day 17 — you're the BOSS of balance!",
    challenges: [
      {
        id: "w3d3c1",
        title: "4-Minute Mountain",
        description: "Stand strong for 4 minutes!",
        instruction:
          "Feet together near the couch. 4 minutes. You know the drill — you're a mountain!",
        durationSeconds: 240,
        emoji: "🏔️",
        tip: "This is easy for you now! Look how far you've come!",
      },
      {
        id: "w3d3c2",
        title: "One-Leg Reach",
        description: "Balance on one foot and reach your arms out!",
        instruction:
          "Near the wall. Stand on one foot and reach your arms in different directions — up, out, forward. Then switch feet!",
        durationSeconds: 30,
        emoji: "⭐",
        tip: "Moving your arms while balancing is an advanced move! You're advanced!",
      },
      {
        id: "w3d3c3",
        title: "Pillow Balance",
        description: "Stand on the pillow for 45 seconds!",
        instruction:
          "Pillow on the floor near the wall. Stand on it for 45 seconds. Use the wall only if you really need to!",
        durationSeconds: 45,
        emoji: "🛋️",
        tip: "Your legs are learning to balance on ANY surface!",
      },
    ],
  },
  {
    day: 18,
    week: 3,
    title: "The Big Push",
    unlockMessage: "Day 18 — pushing towards greatness!",
    challenges: [
      {
        id: "w3d4c1",
        title: "4.5-Minute Stand",
        description: "Stand strong for 4.5 minutes!",
        instruction:
          "Near the table. Feet together. 4 and a half minutes! You're SO close to 5 minutes!",
        durationSeconds: 270,
        emoji: "🔥",
        tip: "Just 30 seconds more than yesterday. You WILL hit 5 minutes soon!",
      },
      {
        id: "w3d4c2",
        title: "Flamingo Star",
        description: "40 seconds each foot!",
        instruction:
          "Near the wall. Balance on one foot for 40 seconds, then switch. You're a flamingo STAR!",
        durationSeconds: 45,
        emoji: "⭐",
        tip: "40 seconds! That's almost a full minute on one foot!",
      },
      {
        id: "w3d4c3",
        title: "Eyes Closed Challenge",
        description: "30 seconds with eyes closed!",
        instruction:
          "Near the wall. Feet together. Close your eyes. Stand still for 30 seconds! Open eyes and grab wall if needed.",
        durationSeconds: 30,
        emoji: "😌",
        tip: "30 seconds without seeing is SUPER hard. You're SUPER strong!",
      },
    ],
  },
  {
    day: 19,
    week: 3,
    title: "Nearly Unstoppable",
    unlockMessage: "Day 19! You're becoming UNSTOPPABLE!",
    challenges: [
      {
        id: "w3d5c1",
        title: "4.5-Minute Rock",
        description: "4.5 minutes of rock-solid standing!",
        instruction:
          "Near the couch. Feet together. 4 minutes 30 seconds. You're a rock. Rocks don't lean!",
        durationSeconds: 270,
        emoji: "🪨",
        tip: "By now you know you're strong enough. Believe in your legs!",
      },
      {
        id: "w3d5c2",
        title: "Pillow Flamingo",
        description: "One foot on a pillow!",
        instruction:
          "Pillow on the floor near the wall. Stand on one foot ON the pillow! This is advanced balance training! Use wall for safety.",
        durationSeconds: 15,
        emoji: "🦩",
        tip: "One foot on a pillow — only balance champions can do this!",
      },
      {
        id: "w3d5c3",
        title: "Power Squats",
        description: "15 slow squats!",
        instruction:
          "Near the table. 15 slow squats. Down for 3, up for 3. Feel those power legs!",
        durationSeconds: 90,
        emoji: "💪",
        tip: "15 squats! You started with way less. LOOK at your progress!",
      },
    ],
  },
  {
    day: 20,
    week: 3,
    title: "Almost Legendary",
    unlockMessage: "Day 20! Your strength is becoming LEGENDARY!",
    challenges: [
      {
        id: "w3d6c1",
        title: "5-Minute Attempt!",
        description: "TRY for 5 minutes! This is the big one!",
        instruction:
          "Stand near the couch. Feet together. Hands on hips. Try for 5 minutes! If you need to wobble or adjust, that's okay — just keep standing!",
        durationSeconds: 300,
        emoji: "🎯",
        tip: "This is your FIRST try at 5 minutes! Even 4 minutes is amazing!",
      },
      {
        id: "w3d6c2",
        title: "One-Leg Hero",
        description: "45 seconds each foot!",
        instruction:
          "Near the wall. 45 seconds on each foot. You might not even need the wall anymore!",
        durationSeconds: 50,
        emoji: "🦸",
        tip: "45 seconds on one foot! You're practically a superhero!",
      },
    ],
  },
  {
    day: 21,
    week: 3,
    title: "Week 3 Finale!",
    unlockMessage:
      "WEEK 3 FINALE! 3 weeks of training! You are INCREDIBLE!",
    challenges: [
      {
        id: "w3d7c1",
        title: "5-Minute Champion!",
        description: "5 minutes standing strong!",
        instruction:
          "Stand near the table. Feet together. 5 MINUTES! You've trained for 3 weeks for this moment! Stand tall, stand proud, stand STRONG!",
        durationSeconds: 300,
        emoji: "🏆",
        tip: "THIS IS IT! 5 MINUTES! You are a CHAMPION!",
      },
      {
        id: "w3d7c2",
        title: "Flamingo Champion",
        description: "45 seconds each foot — no wall!",
        instruction:
          "The wall is nearby, but you probably don't need it! 45 seconds on each foot!",
        durationSeconds: 50,
        emoji: "🏆",
        tip: "You're a balance CHAMPION!",
      },
      {
        id: "w3d7c3",
        title: "Champion Celebration",
        description: "Celebrate with your best moves!",
        instruction:
          "Dance, march, jump, do whatever makes you feel strong! Then freeze in your strongest pose!",
        durationSeconds: 30,
        emoji: "🎉",
        tip: "3 WEEKS DONE! You are AMAZING!",
      },
    ],
  },

  // ===== WEEK 4: "LEGEND" =====
  {
    day: 22,
    week: 4,
    title: "Legend Training",
    unlockMessage:
      "Welcome to the FINAL WEEK — LEGEND week! You've earned this!",
    challenges: [
      {
        id: "w4d1c1",
        title: "5-Minute Master",
        description: "5 minutes — you've done it before, do it again!",
        instruction:
          "Stand near the couch. Feet together. 5 minutes. You're a 5-minute master now! Stand strong!",
        durationSeconds: 300,
        emoji: "🌟",
        tip: "5 minutes is YOUR thing now. Own it!",
      },
      {
        id: "w4d1c2",
        title: "One-Foot Master",
        description: "1 minute on each foot!",
        instruction:
          "Near the wall. Can you hold ONE MINUTE on each foot? The wall is there for safety but try not to use it!",
        durationSeconds: 65,
        emoji: "🦩",
        tip: "1 whole minute on one foot! That's LEGENDARY!",
      },
      {
        id: "w4d1c3",
        title: "Eyes Closed Pro",
        description: "45 seconds with eyes closed!",
        instruction:
          "Near the wall. Feet together. Eyes closed. 45 seconds. You've got this!",
        durationSeconds: 45,
        emoji: "😌",
        tip: "Your body knows how to balance even without seeing!",
      },
    ],
  },
  {
    day: 23,
    week: 4,
    title: "Unstoppable Force",
    unlockMessage: "Day 23 — you are an UNSTOPPABLE FORCE!",
    challenges: [
      {
        id: "w4d2c1",
        title: "Iron Stand",
        description: "5 minutes — calm and steady!",
        instruction:
          "Near the table. 5 minutes. Try to be as still as possible. Breathe slowly. You're made of iron!",
        durationSeconds: 300,
        emoji: "🔩",
        tip: "Focus on slow breathing. In through your nose, out through your mouth.",
      },
      {
        id: "w4d2c2",
        title: "Pillow Master",
        description: "Stand on a pillow for 60 seconds!",
        instruction:
          "Pillow on the floor near the wall. Stand on it for 1 full minute! Your legs know how to balance on anything now!",
        durationSeconds: 60,
        emoji: "🛋️",
        tip: "A whole minute on a pillow! Your legs are SMART!",
      },
      {
        id: "w4d2c3",
        title: "Flamingo Legend",
        description: "1 minute each foot!",
        instruction:
          "Near the wall. 60 seconds left foot, 60 seconds right foot. You're a LEGEND!",
        durationSeconds: 65,
        emoji: "⭐",
        tip: "1 minute per foot. Absolutely legendary!",
      },
    ],
  },
  {
    day: 24,
    week: 4,
    title: "Power Mode",
    unlockMessage: "Day 24 — POWER MODE ACTIVATED!",
    challenges: [
      {
        id: "w4d3c1",
        title: "5-Minute Zen",
        description: "5 minutes — perfectly calm and still!",
        instruction:
          "Stand near the couch. 5 minutes. Be as calm and still as possible. You're in total control of your body!",
        durationSeconds: 300,
        emoji: "🧘",
        tip: "Notice how EASY 5 minutes feels now? That's because you're STRONG!",
      },
      {
        id: "w4d3c2",
        title: "Airplane Legend",
        description: "30 seconds each side — no wall!",
        instruction:
          "Airplane pose! One foot, arms out, lean forward. 30 seconds each side. The wall is nearby but you probably don't need it!",
        durationSeconds: 35,
        emoji: "✈️",
        tip: "You're flying without needing an airport!",
      },
      {
        id: "w4d3c3",
        title: "Power Squats",
        description: "20 slow squats!",
        instruction:
          "Near the table. 20 slow squats! Your legs are powerful machines!",
        durationSeconds: 120,
        emoji: "💪",
        tip: "20 squats! Your legs are POWERHOUSES!",
      },
    ],
  },
  {
    day: 25,
    week: 4,
    title: "Final Countdown",
    unlockMessage: "Day 25 — the FINAL COUNTDOWN begins!",
    challenges: [
      {
        id: "w4d4c1",
        title: "5-Minute Master",
        description: "5 minutes, easy!",
        instruction:
          "Near the table. 5 minutes standing. This is second nature to you now!",
        durationSeconds: 300,
        emoji: "🌟",
        tip: "5 minutes is just what you DO now. So proud of you!",
      },
      {
        id: "w4d4c2",
        title: "Eyes Closed Master",
        description: "1 minute with eyes closed!",
        instruction:
          "Near the wall. Feet together. Eyes closed. 1 full minute! Your body is a balancing machine!",
        durationSeconds: 60,
        emoji: "😌",
        tip: "1 minute without seeing! Your balance is INCREDIBLE!",
      },
      {
        id: "w4d4c3",
        title: "Pillow Flamingo",
        description: "One foot on a pillow — 20 seconds each!",
        instruction:
          "Pillow on floor near wall. One foot on the pillow, 20 seconds each foot. The ultimate balance challenge!",
        durationSeconds: 25,
        emoji: "🦩",
        tip: "This is the hardest thing in the whole program and you're DOING IT!",
      },
    ],
  },
  {
    day: 26,
    week: 4,
    title: "Legend Status",
    unlockMessage: "Day 26 — you have achieved LEGEND STATUS!",
    challenges: [
      {
        id: "w4d5c1",
        title: "5-Minute Legend",
        description: "5 minutes, no sweat!",
        instruction:
          "Near the couch. 5 minutes standing tall. You're a legend and this is your warm-up!",
        durationSeconds: 300,
        emoji: "🏅",
        tip: "You've done this so many times now. You are INCREDIBLE!",
      },
      {
        id: "w4d5c2",
        title: "One-Leg Legend",
        description: "1 minute each foot — try without the wall!",
        instruction:
          "Stand near (but not touching) the wall. 1 minute on each foot. You might surprise yourself!",
        durationSeconds: 65,
        emoji: "🦸",
        tip: "Many adults can't do 1 minute on one foot! YOU CAN!",
      },
      {
        id: "w4d5c3",
        title: "Everything Challenge",
        description: "Eyes closed, then one foot, then pillow!",
        instruction:
          "Near the wall: 1) Eyes closed, 20 seconds. 2) One foot, 20 seconds each. 3) Stand on pillow, 20 seconds. The ultimate combo!",
        durationSeconds: 90,
        emoji: "🔥",
        tip: "You just did ALL the hard things back to back!",
      },
    ],
  },
  {
    day: 27,
    week: 4,
    title: "Grand Finale Eve",
    unlockMessage:
      "Day 27 — tomorrow is the GRAND FINALE! This is your final practice!",
    challenges: [
      {
        id: "w4d6c1",
        title: "5-Minute Perfect",
        description: "5 minutes, perfectly still!",
        instruction:
          "Near the table. 5 minutes of perfect, still, strong standing. Show yourself how far you've come!",
        durationSeconds: 300,
        emoji: "💎",
        tip: "Tomorrow is the big day! Today you prove you're ready!",
      },
      {
        id: "w4d6c2",
        title: "Flamingo Perfect",
        description: "1 minute each foot, smooth and steady!",
        instruction:
          "Near the wall. 1 minute each foot. Smooth, calm, balanced. Like a real flamingo!",
        durationSeconds: 65,
        emoji: "🦩",
        tip: "Smooth and steady — that's what legends do!",
      },
      {
        id: "w4d6c3",
        title: "Ready Celebration",
        description: "Celebrate! Tomorrow is the big day!",
        instruction:
          "Do your best victory march! Tomorrow you show the world what strong legs look like!",
        durationSeconds: 30,
        emoji: "🎆",
        tip: "Get pumped! Tomorrow you become a LEGEND!",
      },
    ],
  },
  {
    day: 28,
    week: 4,
    title: "THE GRAND FINALE!",
    unlockMessage:
      "THIS IS IT! THE GRAND FINALE! 28 days of training! You are about to prove you're a LEGEND!",
    challenges: [
      {
        id: "w4d7c1",
        title: "THE 5-MINUTE STAND!",
        description: "5 minutes, standing tall, not leaning, no wobbles!",
        instruction:
          "Stand near the couch or table. Feet together. Hands on hips. THIS IS THE BIG ONE! 5 minutes of perfectly strong standing! No leaning, no wobbling, no touching anything! YOU ARE STRONG! YOU ARE A LEGEND!",
        durationSeconds: 300,
        emoji: "👑",
        tip: "28 days of training have led to THIS moment. YOUR LEGS ARE STRONG!",
      },
      {
        id: "w4d7c2",
        title: "LEFT FOOT BALANCE!",
        description: "Balance on your left foot like a pro!",
        instruction:
          "Near the wall. Left foot only. Hold as long as you can! You're a one-foot balance MASTER!",
        durationSeconds: 60,
        emoji: "🦶",
        tip: "Your left leg is STRONG! Show it off!",
      },
      {
        id: "w4d7c3",
        title: "RIGHT FOOT BALANCE!",
        description: "Balance on your right foot like a pro!",
        instruction:
          "Near the wall. Right foot only. Hold as long as you can! You're incredible!",
        durationSeconds: 60,
        emoji: "🦶",
        tip: "Your right leg is STRONG! Show it off!",
      },
      {
        id: "w4d7c4",
        title: "LEGEND CELEBRATION!",
        description: "YOU DID IT! CELEBRATE!",
        instruction:
          "Dance! Jump! March! Celebrate! You completed the ENTIRE PROGRAM! You can stand for 5 minutes, balance on each foot, and your legs are SUPER STRONG! You are a LEGEND!",
        durationSeconds: 60,
        emoji: "🏆",
        tip: "YOU. ARE. A. LEGEND! 28 days of hard work! SO PROUD OF YOU!",
      },
    ],
  },
];

export default program;

export const weekNames = [
  "",
  "Rookie Stander",
  "Balance Builder",
  "Strength Champion",
  "LEGEND",
];

export const weekColors = [
  "",
  "from-green-400 to-emerald-500",
  "from-blue-400 to-indigo-500",
  "from-purple-400 to-fuchsia-500",
  "from-yellow-400 to-orange-500",
];
