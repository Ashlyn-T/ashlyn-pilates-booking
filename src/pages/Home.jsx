import { useState, useEffect } from "react";
import liff from "@line/liff";

function Home() {

  const [schedule, setSchedule] = useState([]);
  const [bookedTimes, setBookedTimes] = useState([]);

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [studentName, setStudentName] = useState("");
  const [lineUser, setLineUser] = useState(null);

  const [booking, setBooking] = useState(null);

  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);


  const API_URL = import.meta.env.VITE_API_URL;



  // LIFF
  useEffect(() => {

    liff.init({
      liffId: "2010766292-pKtMdQb8",
    })

    .then(()=>{


      if(liff.isLoggedIn()){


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


      }else{

        liff.login();

      }


    })

    .catch((error)=>{

      console.log(
        "LIFF ERROR",
        error
      );

    });


  }, []);







  // 取得課程
  async function loadSchedule(){


    const res = await fetch(API_URL);

    const data = await res.json();


    console.log(
      "API DATA:",
      data
    );



    const grouped =
      data.schedule.reduce(

        (result,item)=>{


          const exist =
          result.find(
            d=>d.date===item.date
          );


          if(exist){

            exist.times.push(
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



    setSchedule(grouped);


    setBookedTimes(
      data.bookings || []
    );


    setLoading(false);


  }





  useEffect(()=>{


    loadSchedule();


  },[]);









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




      // 更新前端已預約列表

      setBookedTimes(prev=>[

        ...prev,

        {

          date:selectedDate.date,

          time:selectedTime

        }

      ]);




      setBooking(
        bookingData
      );



      // 清除選擇

      setSelectedTime(null);

      setSelectedDate(null);



    }


    catch(error){


      console.log(
        error
      );


      alert(
        "預約失敗"
      );


    }


    finally{


      setBookingLoading(false);


    }


  }









  return (

    <div className="booking-container">


      <h1>
        ♥︎ Ashlyn Pilates ♥︎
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
            請選擇日期
          </p>



          <div className="date-list">


          {schedule.map((day)=>(


            <button

              key={day.date}

              onClick={()=>{

                setSelectedDate(day);

                setBooking(null);

              }}

            >

              {day.date}

            </button>


          ))}



          </div>


        </>

      )}









      {!loading && selectedDate && (


        <>


          <p>
            日期：
            <b>
              {selectedDate.date}
            </b>
          </p>



          <p>
            請選擇時間
          </p>





          <div className="date-list">



          {schedule
  .find(
    (day)=>day.date === selectedDate.date
  )
  ?.times

  .filter((time)=>{


    return !bookedTimes.some(

      (booked)=>

        booked.date === selectedDate.date &&

        booked.time === time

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



            <button

              key={time}

              onClick={()=>{

                setSelectedTime(time);

              }}

            >

              {time}

            </button>


          ))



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
                {selectedDate.date}
              </p>


              <p>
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

            ← 返回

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



    <button

      onClick={()=>{

        setBooking(null);

        setSelectedDate(null);

        setSelectedTime(null);

      }}

    >

      ← 返回日期

    </button>


  </div>

)}



    




    </div>

  );

}


export default Home;