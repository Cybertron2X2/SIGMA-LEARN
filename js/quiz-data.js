window.QUIZ_BANK = {
  vocabulaire: [
    {
      q: "Que signifie 'I ni sɔgɔma' ?",
      type: "mcq",
      options: [
        "Bonsoir",
        "Bonjour",
        "Merci",
        "Au revoir"
      ],
      answer: 1,
      explanation: "I ni sɔgɔma signifie Bonjour."
    },

    {
      q: "Comment dit-on 'merci' en dioula ?",
      type: "mcq",
      options: [
        "I ni ce",
        "Aw ni wula",
        "Awo",
        "Nse"
      ],
      answer: 0,
      explanation: "'I ni ce' signifie merci."
    },

    {
      q: "Le chiffre 5 se dit _______",
      type: "fill",
      options: ["duuru"],
      answer: 0,
      explanation: "'Duuru' signifie cinq."
    }
  ],

  grammaire: [
    {
      q: "Le dioula est une langue tonale.",
      type: "tf",
      options: ["Vrai", "Faux"],
      answer: 0,
      explanation: "Oui, les tons changent le sens."
    }
  ],

  culture: [
    {
      q: "Le dioula est largement parlé en Côte d’Ivoire.",
      type: "tf",
      options: ["Vrai", "Faux"],
      answer: 0,
      explanation: "C'est une langue très utilisée."
    }
  ]
};

// Défi rapide automatique
window.QUIZ_BANK.express = [
  ...window.QUIZ_BANK.vocabulaire,
  ...window.QUIZ_BANK.grammaire,
  ...window.QUIZ_BANK.culture
]
.sort(() => Math.random() - 0.5)
.slice(0, 10);