import { useState, useEffect } from "react";
import liff from "@line/liff";

function Home() {

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [booking, setBooking] = useState(null);

  const [schedule, setSchedule] = useState([]);
  const [bookedTimes, setBookedTimes] = useState([]);

  const [studentName, setStudentName] = useState("");
  const [lineUser, setLineUser] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;


  // LINE LIFF
  useEffect(() => {

    liff
      .init({
        liffId: "2010766292-pKtMdQb8",
      })
      .then(() => {

        if (liff.isLoggedIn()) {

          liff.getProfile()
            .then((profile) => {

              console.log("LINE PROFILE:", profile);

              setLineUser(profile);
              setStudentName(profile.displayName);

            });

        }

      })
      .catch((error) => {

        console.log("LIFF ERROR:", error);

      });

  }, []);



  // 取得班表 + 預約資料
  useEffect(() => {

    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {


        console.log("API DATA:", data);


        // 建立日期班表
        const groupedSchedule = data.schedule.reduce(
          (result, item) => {

            const existingDate = result.find(
              (day) => day.date === item.date
            );


            if (existingDate) {

              existingDate.times.push(item.time);

            } else {

              result.push({
                date: item.date,
                times: [item.time],
              });

            }


            return result;

          },
          []
        );


        console.log("GROUPED:", groupedSchedule);



        setSchedule(groupedSchedule);



        // 確保一定是 array
        setBookedTimes(
          Array.isArray(data.bookings)
            ? data.bookings
            : []
        );


        console.log(
          "BOOKINGS:",
          data.bookings
        );


      })
      .catch((error) => {

        console.log(
          "API ERROR:",
          error
        );

      });


  }, []);



  return (

    <div className="booking-container">


      <h1>
        ♥︎ 𝑨𝒔𝒉𝒍𝒚𝒏 𝑷𝒊𝒍𝒂𝒕𝒆𝒔 ♥︎
      </h1>


      <h2>
        預約課程
      </h2>



      {!selectedDate && (

        <>

          <p>
            請選擇上課日期
          </p>


          <div className="date-list">

            {schedule.map((item) => (

              <button
                key={item.date}
                onClick={() => {

                  setSelectedDate(item);
                  setSelectedTime(null);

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
            <strong>
              {selectedDate.date}
            </strong>
          </p>


          <p>
            請選擇時間
          </p>



          <div className="date-list">


            {selectedDate.times

              .filter((time) => {


                return !bookedTimes.some(
                  (booking) =>

                    booking.date === selectedDate.date &&
                    booking.time === time

                );


              })


              .map((time) => (


                <button

                  key={time}

                  onClick={() => {

                    setSelectedTime(time);

                  }}

                >

                  {time}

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

                onChange={(e)=>{

                  setStudentName(
                    e.target.value
                  );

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

                onClick={async()=>{


                  if(!studentName){

                    alert(
                      "請輸入姓名"
                    );

                    return;

                  }



                  const bookingData = {

                    date:selectedDate.date,

                    time:selectedTime,

                    name:studentName,

                  };



                  const response = await fetch(

                    API_URL,

                    {

                      method:"POST",

                      body:JSON.stringify(
                        bookingData
                      ),

                    }

                  );



                  const result =
                    await response.json();



                  if(!result.success){

                    alert(
                      result.message
                    );

                    return;

                  }




                  setBooking(
                    bookingData
                  );



                  setBookedTimes(

                    [

                      ...bookedTimes,

                      {

                        date:selectedDate.date,

                        time:selectedTime,

                      }

                    ]

                  );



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

            onClick={()=>{

              setSelectedDate(null);

              setSelectedTime(null);

            }}

          >

            ← 返回日期

          </button>



        </>

      )}


    </div>

  );

}


export default Home;