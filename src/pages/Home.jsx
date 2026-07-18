import { useState, useEffect } from "react";
import schedule from "../data/schedule.js";

function Home() {

  console.log("Home");

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [booking, setBooking] = useState(null);
  const [bookedTimes, setBookedTimes] = useState([]);
  const [studentName, setStudentName] = useState("");
  const API_URL = "https://script.google.com/macros/s/AKfycbwjsgrGpfM6q0Trl7N6sbqHQcgbeTdrcnCtM5fXpEZOrqCy63qhBL_9jffYG9zZhiYwbQ/exec";
useEffect(() => {

  fetch(API_URL)
    .then((res) => res.json())
    .then((data) => {

      setBookedTimes(data);

    });

}, []);


  return (
    <div className="booking-container">

    <h1>♥︎ 𝑨𝒔𝒉𝒍𝒚𝒏 𝑷𝒊𝒍𝒂𝒕𝒆𝒔 ♥︎</h1>
      <h2>預約課程</h2>


      {!selectedDate && (
        <>
          <p>請選擇上課日期</p>

          <div className="date-list">

            {schedule.map((item) => (
  <button
    key={item.date}
    onClick={() => {
      setSelectedDate(item);
    }}
  >
    {item.date}
  </button>
))}

          </div>
        </>
      )}



    {selectedDate && (
        <>

          <p>
            已選日期：
            <strong>{selectedDate.date}</strong>
          </p>


          <p>
            請選擇時間
          </p>


          <div className="date-list">

         {selectedDate.times
  .filter((slot) => {
    return (
      slot.available &&
      !bookedTimes.some(
        (booking) =>
          booking.date === selectedDate.date &&
          booking.time === slot.time
      )
    );
  })
  .map((slot) => (

    <button
      key={slot.time}
      onClick={() => {
        setSelectedTime(slot.time);
      }}
    >
      {slot.time}
    </button>

))}

          </div>

{selectedTime && (
  <div>
    <h3>
      確認預約
    </h3>

    <input
      type="text"
      placeholder="請輸入姓名"
      value={studentName}
      onChange={(e) => {
        setStudentName(e.target.value);
      }}
    />

    <p>
      日期：
      {selectedDate.date}
    </p>

    <p>
      時間：
      {selectedTime}
    </p>

   <button
  onClick={async () => {

    if (!studentName) {
  alert("請輸入姓名");
  return;
}

   const bookingData = {
  date: selectedDate.date,
  time: selectedTime,
  name: studentName,
};


   const response = await fetch(API_URL, {
  method:"POST",
  body:JSON.stringify(bookingData),
});


const result = await response.json();


if (!result.success) {

  alert(result.message);

  return;

}


    setBooking(bookingData);


    setBookedTimes([
      ...bookedTimes,
      bookingData
    ]);

  }}
>
  確認預約
</button>
  </div>
)}

{booking && (
  <div>
    <h3>
      🎉 預約成功
    </h3>

    <p>
      日期：
      {booking.date}
    </p>

    <p>
      時間：
      {booking.time}
    </p>
    <p>
  姓名：
  {booking.name}
</p>
  </div>
)}
          <button
            onClick={() => setSelectedDate(null)}
          >
            ← 返回日期
          </button>

        </>
      )}

    </div>
  );
}


export default Home; 