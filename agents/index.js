const arabianAgents = [
  {
    id: 1,
    number: 7842,
    name: "Khalid Al-Rashid",
    codename: "DESERT FALCON",
    nationality: "Saudi Arabian",
    age: 34,
    skills: ["Surveillance", "Combat", "Languages"],
    status: "Active",
    Hours: {
      dailyHours: 8,
      weeklyHours: 40,
      monthlyHours: 160,
    },
  },
  {
    id: 2,
    number: 3156,
    name: "Tariq Ibn Zayed",
    codename: "SAND VIPER",
    nationality: "Emirati",
    age: 29,
    skills: ["Hacking", "Infiltration", "Disguise"],
    status: "Active",
    Hours: {
      dailyHours: 6,
      weeklyHours: 30,
      monthlyHours: 120,
    },
  },
  {
    id: 3,
    number: 9473,
    name: "Omar Al-Farouq",
    codename: "IRON CRESCENT",
    nationality: "Jordanian",
    age: 41,
    skills: ["Explosives", "Tactics", "Negotiation"],
    status: "Undercover",
    Hours: {
      dailyHours: 12,
      weeklyHours: 60,
      monthlyHours: 240,
    },
  },
  {
    id: 4,
    number: 5291,
    name: "Yusuf Al-Mansouri",
    codename: "BLACK DUNE",
    nationality: "Emirati",
    age: 37,
    skills: ["Sniper", "Tracking", "Survival"],
    status: "Active",
    Hours: {
      dailyHours: 9,
      weeklyHours: 45,
      monthlyHours: 180,
    },
  },
  {
    id: 5,
    number: 6638,
    name: "Hassan Al-Qahtani",
    codename: "PHANTOM WIND",
    nationality: "Saudi Arabian",
    age: 45,
    skills: ["Intelligence Analysis", "Cryptography", "Combat"],
    status: "Retired",
    Hours: {
      dailyHours: 4,
      weeklyHours: 20,
      monthlyHours: 80,
    },
  },
  {
    id: 6,
    number: 1047,
    name: "Samir Al-Hadrami",
    codename: "GOLDEN HAWK",
    nationality: "Yemeni",
    age: 32,
    skills: ["Piloting", "Navigation", "Weapons"],
    status: "Active",
    Hours: {
      dailyHours: 10,
      weeklyHours: 50,
      monthlyHours: 200,
    },
  },
  {
    id: 7,
    number: 8820,
    name: "Faisal Al-Otaibi",
    codename: "RED MIRAGE",
    nationality: "Saudi Arabian",
    age: 38,
    skills: ["Cyber Warfare", "Forgery", "Stealth"],
    status: "Undercover",
    Hours: {
      dailyHours: 11,
      weeklyHours: 55,
      monthlyHours: 220,
    },
  },
  {
    id: 8,
    number: 4402,
    name: "Ziad Al-Khouri",
    codename: "NIGHT SCORPION",
    nationality: "Lebanese",
    age: 30,
    skills: ["Martial Arts", "Assassination", "Escape"],
    status: "Active",
    Hours: {
      dailyHours: 7,
      weeklyHours: 35,
      monthlyHours: 140,
    },
  },
  {
    id: 9,
    number: 2965,
    name: "Adel Al-Ghamdi",
    codename: "STORM RIDER",
    nationality: "Saudi Arabian",
    age: 43,
    skills: ["Interrogation", "Psychology", "Languages"],
    status: "Active",
    Hours: {
      dailyHours: 9,
      weeklyHours: 45,
      monthlyHours: 185,
    },
  },
  {
    id: 10,
    number: 7713,
    name: "Nasser Al-Balushi",
    codename: "SILVER SAND",
    nationality: "Omani",
    age: 36,
    skills: ["Maritime Ops", "Diving", "Demolition"],
    status: "Active",
    Hours: {
      dailyHours: 8,
      weeklyHours: 42,
      monthlyHours: 168,
    },
  },
  {
    id: 11,
    number: 3389,
    name: "Walid Al-Shamsi",
    codename: "DESERT GHOST",
    nationality: "Emirati",
    age: 28,
    skills: ["Parkour", "Electronics", "Hacking"],
    status: "Training",
    Hours: {
      dailyHours: 5,
      weeklyHours: 25,
      monthlyHours: 100,
    },
  },
  {
    id: 12,
    number: 6174,
    name: "Rami Al-Dabbagh",
    codename: "BRONZE EAGLE",
    nationality: "Syrian",
    age: 40,
    skills: ["Sniper", "Camouflage", "Survival"],
    status: "Active",
    Hours: {
      dailyHours: 10,
      weeklyHours: 48,
      monthlyHours: 192,
    },
  },
  {
    id: 13,
    number: 9901,
    name: "Bilal Al-Zahrani",
    codename: "SILENT DUNE",
    nationality: "Saudi Arabian",
    age: 33,
    skills: ["Linguistics", "Diplomacy", "Counter-Intelligence"],
    status: "Undercover",
    Hours: {
      dailyHours: 13,
      weeklyHours: 65,
      monthlyHours: 260,
    },
  },
  {
    id: 14,
    number: 5567,
    name: "Majid Al-Kuwaiti",
    codename: "TWIN PALMS",
    nationality: "Kuwaiti",
    age: 47,
    skills: ["Finance", "Asset Acquisition", "Networking"],
    status: "Active",
    Hours: {
      dailyHours: 6,
      weeklyHours: 32,
      monthlyHours: 128,
    },
  },
  {
    id: 15,
    number: 2230,
    name: "Saud Al-Harbi",
    codename: "BURNING SANDS",
    nationality: "Saudi Arabian",
    age: 31,
    skills: ["Close Protection", "Driving", "Combat"],
    status: "Active",
    Hours: {
      dailyHours: 8,
      weeklyHours: 40,
      monthlyHours: 162,
    },
  },
  {
    id: 16,
    number: 8856,
    name: "Ibrahim Al-Bahraini",
    codename: "PEARL DIVER",
    nationality: "Bahraini",
    age: 39,
    skills: ["Underwater Ops", "Signals", "Covert Entry"],
    status: "Active",
    Hours: {
      dailyHours: 9,
      weeklyHours: 47,
      monthlyHours: 188,
    },
  },
  {
    id: 17,
    number: 4418,
    name: "Karim Al-Qatari",
    codename: "OASIS WOLF",
    nationality: "Qatari",
    age: 35,
    skills: ["Intelligence Gathering", "Bribery", "Surveillance"],
    status: "Undercover",
    Hours: {
      dailyHours: 14,
      weeklyHours: 70,
      monthlyHours: 280,
    },
  },
  {
    id: 18,
    number: 7025,
    name: "Moussa Al-Iraqi",
    codename: "TIGRIS SHADOW",
    nationality: "Iraqi",
    age: 44,
    skills: ["Urban Warfare", "Bomb Disposal", "Leadership"],
    status: "Active",
    Hours: {
      dailyHours: 11,
      weeklyHours: 53,
      monthlyHours: 212,
    },
  },
  {
    id: 19,
    number: 1184,
    name: "Tarek Al-Masri",
    codename: "NILE CROCODILE",
    nationality: "Egyptian",
    age: 27,
    skills: ["Hacking", "Social Engineering", "Forgery"],
    status: "Training",
    Hours: {
      dailyHours: 5,
      weeklyHours: 28,
      monthlyHours: 110,
    },
  },
  {
    id: 20,
    number: 6603,
    name: "Amir Al-Tunisi",
    codename: "MAGHREB BLADE",
    nationality: "Tunisian",
    age: 42,
    skills: ["Swordsmanship", "Tactics", "Explosives"],
    status: "Retired",
    Hours: {
      dailyHours: 3,
      weeklyHours: 15,
      monthlyHours: 60,
    },
  },
];

arabianAgents.forEach((agent) => {
  document.body.innerHTML += `<div class="agent-card">
  <div class="card-header">
    <div class="avatar">${agent.id}</div>
    <div>
      <p class="agent-name">${agent.name}</p>
      <p class="agent-codename">${agent.codename}</p>
    </div>
    <span class="badge-num">${agent.number}</span>
  </div>

  <div class="card-body">
    <div class="info-row">
      <i class="ti ti-building-mosque"></i>
      <span>${agent.nationality}</span>
      <span class="age">Age ${agent.age}</span>
    </div>
    <div class="info-row">
      <i class="ti ti-shield-check"></i>
      <span>Status</span>
      <span class="status-badge status-active">
        <span class="status-dot"></span>${agent.status}
      </span>
    </div>
    <div class="skills-row">
      <span class="skill-pill">${agent.skills[0]},</span>
      <span class="skill-pill">${agent.skills[1]},</span>
      <span class="skill-pill">${agent.skills[2]}.</span>
    </div>
  </div>

  <div class="card-footer">
    <div class="hour-block">
      <span class="hour-val">hours</span>
      <span class="hour-lbl">daily</span>
    </div>
    <div class="hour-block border-x">
      <span class="hour-val">${agent.Hours.dailyHours}</span>
      <span class="hour-lbl">Weekly</span>
    </div>
    <div class="hour-block">
      <span class="hour-val">${agent.Hours.weeklyHours}</span>
      <span class="hour-lbl">Monthly</span>
      <span class="hour-val">${agent.Hours.monthlyHoursHours}</span>
    </div>
  </div>
</div>`;
});
