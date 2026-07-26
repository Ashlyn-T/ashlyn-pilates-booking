import { useState, useEffect } from "react";
import liff from "@line/liff";

function Home() {

  console.log("Home");


  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [booking, setBooking] = useState(null);

  const [bookedTimes, setBookedTimes] = useState([]);

  const [studentName, setStudentName] = useState("");

  const [schedule, setSchedule] = useState([]);

  const [loading, setLoading] = useState(true);

  const [lineUser, setLineUser] = useState(null);


  const API_URL = import.meta.env.VITE_API_URL;



  // LINE LIFF 登入
  useEffect(() => {

    liff
      .init({
        liffId: "2010766292-pKtMdQb8",
      })
      .then(() => {


        if (liff.isLoggedIn()) {


          liff.getProfile()
            .then((profile) => {


              console.log(
                "LINE PROFILE:",
                profile
              );


              setLineUser(profile);


              if (profile.displayName) {

                setStudentName(
                  profile.displayName
                );

              }


            })
            .catch((error)=>{

              console.log(
                "PROFILE ERROR:",
                error
              );

            });



        } else {


          liff.login();


        }


      })
      .catch((err)=>{

        console.log(
          "LIFF ERROR:",
          err
        );

      });


  }, []);





  // 取得課程資料
  useEffect(() => {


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


              const existingDate =
                result.find(
                  (day)=>
                    day.date === item.date
                );


              if(existingDate){


                existingDate.times.push(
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



        console.log(
          "GROUPED:",
          groupedSchedule
        );



        setSchedule(
          groupedSchedule
        );


        setBookedTimes(
          Array.isArray(data.bookings)
          ? data.bookings
          : []
        );


        // 資料完成後才顯示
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
          載入課程時間中...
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






      {!loading && selectedDate && (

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

                type="text"

                value={studentName}

                placeholder="姓名"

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



                  const bookingData={


                    date:selectedDate.date,

                    time:selectedTime,

                    name:studentName,

                    lineUserId:
                    lineUser?.userId || ""


                  };




                  const response =
                    await fetch(

                      API_URL,

                      {

                        method:"POST",

                        body:
                        JSON.stringify(
                          bookingData
                        )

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



                  setBookedTimes([

                    ...bookedTimes,

                    {

                      date:selectedDate.date,

                      time:selectedTime

                    }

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