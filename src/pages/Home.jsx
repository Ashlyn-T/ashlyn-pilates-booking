import { useState, useEffect } from "react";
import liff from "@line/liff";

function Home() {

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [booking, setBooking] = useState(null);

  const [bookedTimes, setBookedTimes] = useState([]);

  const [studentName, setStudentName] = useState("");

  const [schedule, setSchedule] = useState([]);

  const [lineUser, setLineUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [bookingLoading, setBookingLoading] = useState(false);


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
            .then((profile)=>{

              console.log(
                "LINE PROFILE:",
                profile
              );


              setLineUser(profile);


              setStudentName(
                profile.displayName
              );


            });


        } else {

          liff.login();

        }


      })
      .catch((error)=>{

        console.log(
          "LIFF ERROR:",
          error
        );

      });


  }, []);






  // 取得預約資料
  useEffect(()=>{


    fetch(API_URL)

      .then((res)=>res.json())

      .then((data)=>{


        console.log(
          "API DATA:",
          data
        );



        const groupedSchedule =
          data.schedule.reduce(

            (result,item)=>{


              const existing =
                result.find(
                  (day)=>
                    day.date === item.date
                );


              if(existing){


                existing.times.push(
                  item.time
                );


              }else{


                result.push({

                  date:item.date,

                  times:[
                    item.time
                  ]

                });


              }


              return result;


            },

            []

          );



        setSchedule(
          groupedSchedule
        );


        setBookedTimes(
          data.bookings || []
        );


        setLoading(false);


      })


      .catch((error)=>{


        console.log(
          "API ERROR:",
          error
        );


        setLoading(false);


      });



  }, []);








  async function handleBooking(){


    if(!studentName){

      alert(
        "請輸入姓名"
      );

      return;

    }



    setBookingLoading(true);



    const bookingData = {


      date:selectedDate.date,

      time:selectedTime,

      name:studentName,

      lineUserId:
      lineUser?.userId || ""


    };




    try{


      await fetch(

        API_URL,

        {

          method:"POST",

          mode:"no-cors",

          body:
          JSON.stringify(
            bookingData
          )

        }

      );




      // 立即更新畫面

      setBookedTimes([

        ...bookedTimes,

        {

          date:selectedDate.date,

          time:selectedTime

        }

      ]);




      setBooking(
        bookingData
      );



    }


    catch(error){


      console.log(
        "BOOKING ERROR:",
        error
      );


      alert(
        "預約失敗，請稍後再試"
      );


    }


    finally{


      setBookingLoading(false);


    }


  }









  return (

    <div className="booking-container">


      <h1>
        ♥︎ 𝑨𝒔𝒉𝒍𝒚𝒏 𝑷𝒊𝒍𝒂𝒕𝒆𝒔 ♥︎
      </h1>


      <h2>
        預約課程
      </h2>





      {loading && (

        <p>
          ⏳ 載入課程時間中...
        </p>

      )}






      {!loading && !selectedDate && (

        <>


          <p>
            請選擇上課日期
          </p>



          <div className="date-list">


            {schedule.map((item)=>(


              <button

                key={item.date}

                onClick={()=>{

                  setSelectedDate(item);

                }}

              >

                {item.date}

              </button>


            ))}


          </div>


        </>


      )}








      {!loading && selectedDate && !booking && (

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

              .filter((time)=>{


                return !bookedTimes.some(

                  (booking)=>

                  booking.date === selectedDate.date &&

                  booking.time === time

                );


              })


              .map((time)=>(


                <button

                  key={time}

                  onClick={()=>{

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

                value={studentName}

                onChange={(e)=>

                  setStudentName(
                    e.target.value
                  )

                }

                placeholder="姓名"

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

                disabled={bookingLoading}

                onClick={handleBooking}

              >

                {

                bookingLoading

                ?

                "⏳ 預約處理中..."

                :

                "確認預約"

                }


              </button>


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



    </div>


  );

}


export default Home;