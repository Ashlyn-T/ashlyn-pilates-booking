const schedule = [
  {
    date: "7/20（日）",
    times: [
      {
        time: "09:00",
        available: true,
      },
      {
        time: "10:00",
        available: true,
      },
      {
        time: "14:00",
        available: true,
      },
      {
        time: "15:00",
        available: false,
      },
    ],
  },

  {
    date: "7/21（一）",
    times: [
      {
        time: "09:00",
        available: true,
      },
      {
        time: "10:00",
        available: true,
      },
      {
        time: "15:00",
        available: false,
      },
    ],
  },

  {
    date: "7/22（二）",
    times: [],
  },
];

console.log("NEW schedule", schedule);

export default schedule;