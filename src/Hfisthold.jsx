import { div, select } from "framer-motion/m";
import React, { useEffect, useRef, useState } from "react";
import { IoLocationOutline, IoSearch } from "react-icons/io5";
import { MdOutlineCancel } from "react-icons/md";
import { FaAngleLeft } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa6";
import { FaCalendarDay } from "react-icons/fa6";
import { FaUserLarge } from "react-icons/fa6";


function Hfisthold() {
  const texts = ["Hotel", "Landmark", "Destination"];
  const [index, setIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const [query, setQuery] = useState("");
  const boxRef = useRef(null);

  const allocations = [
    { name: "Mary", sub: "Region · Turkmenistan" },
    { name: "Lome", sub: "City · Maritime, Togo" },
    { name: "Dubai", sub: "City · UAE" },
    { name: "Paris", sub: "City · France" },
    { name: "London", sub: "City · United Kingdom" },
    { name: "Lagos", sub: "City · Nigeria" },
    { name: "Abuja", sub: "City · Nigeria" },
    { name: "New York", sub: "City · United States" },
    { name: "Los Angeles", sub: "City · United States" },
    { name: "Tokyo", sub: "City · Japan" },
    { name: "Osaka", sub: "City · Japan" },
    { name: "Berlin", sub: "City · Germany" },
    { name: "Munich", sub: "City · Germany" },
    { name: "Rome", sub: "City · Italy" },
    { name: "Milan", sub: "City · Italy" },
    { name: "Barcelona", sub: "City · Spain" },
    { name: "Madrid", sub: "City · Spain" },
    { name: "Lisbon", sub: "City · Portugal" },
    { name: "Porto", sub: "City · Portugal" },
    { name: "Cairo", sub: "City · Egypt" },
    { name: "Alexandria", sub: "City · Egypt" },
    { name: "Bangkok", sub: "City · Thailand" },
    { name: "Phuket", sub: "City · Thailand" },
    { name: "Singapore", sub: "City · Singapore" },
    { name: "Kuala Lumpur", sub: "City · Malaysia" },
    { name: "Istanbul", sub: "City · Turkey" },
    { name: "Antalya", sub: "City · Turkey" },
    { name: "Sydney", sub: "City · Australia" },
    { name: "Melbourne", sub: "City · Australia" },
    { name: "Toronto", sub: "City · Canada" },
    { name: "Vancouver", sub: "City · Canada" },
    { name: "Rio de Janeiro", sub: "City · Brazil" },
    { name: "Sao Paulo", sub: "City · Brazil" },
    { name: "Mexico City", sub: "City · Mexico" },
    { name: "Cancun", sub: "City · Mexico" },
    { name: "Moscow", sub: "City · Russia" },
    { name: "Saint Petersburg", sub: "City · Russia" },
    { name: "Seoul", sub: "City · South Korea" },
    { name: "Busan", sub: "City · South Korea" },
    { name: "Beijing", sub: "City · China" },
    { name: "Shanghai", sub: "City · China" },
    { name: "Delhi", sub: "City · India" },
    { name: "Mumbai", sub: "City · India" },
    { name: "Cape Town", sub: "City · South Africa" },
    { name: "Johannesburg", sub: "City · South Africa" },
    { name: "Amsterdam", sub: "City · Netherlands" },
    { name: "Rotterdam", sub: "City · Netherlands" },
    { name: "Athens", sub: "City · Greece" },
    { name: "Thessaloniki", sub: "City · Greece" },
    { name: "Helsinki", sub: "City · Finland" },
  ];

  const popular = allocations.slice(0, 6);

  // const [selectedDate, setSelectedDate] = useState("");
  // const [showCal, setShowcalendar] = useState(false)
  // const today = new Date()
  // const [curentMonth, setCurrentMonth] = useState(today.getMonth())
  // const [currentYear, setCurrentYear] = useState(today.getFullYear())
  // const getDaysinMonth = (month,year) =>{
  //   const firstDay = new Date(year, month, 1).getDay()
  //    const daysInMonth = new Date(year, month, 1, 0).getDay()
  //    const grid = []
  //    for (let i = 0; i < firstDay; i++) grid.push(null)
  //   for (let i = 1; i <= DaysInMonth; i++) grid.push(i)
  // return grid
  // }

 const today = new Date()

const [showCal, setShowCal] = useState(false)
const [currentMonth, setCurrentMonth] = useState(today.getMonth())
const [currentYear, setCurrentYear] = useState(today.getFullYear())

const [startDate, setStartDate] = useState(null)
const [endDate, setEndDate] = useState(null)

const calRef = useRef(null)

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

// format → 3 Dec
const format = (date) =>
  `${date.getDate()} ${months[date.getMonth()].slice(0, 3)}`

const getDaysinMonth = (month, year) => {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const grid = []

  for (let i = 0; i < firstDay; i++) grid.push(null)
  for (let i = 1; i <= daysInMonth; i++) grid.push(i)

  return grid
}

const isPastDay = (day, offset = 0) => {
  if (!day) return false

  const date = new Date(
    currentYear,
    currentMonth + offset,
    day
  )

  return date < new Date(today.setHours(0, 0, 0, 0))
}

const selectDay = (day, offset = 0) => {
  if (!day || isPastDay(day, offset)) return

  const selected = new Date(
    currentYear,
    currentMonth + offset,
    day
  )

  if (!startDate || endDate) {
    setStartDate(selected)
    setEndDate(null)
  } else if (selected < startDate) {
    setEndDate(startDate)
    setStartDate(selected)
  } else {
     setEndDate(selected)
  setShowCal(false) 
  setOpen(true) 
  }
}

const nextMonth = () => setCurrentMonth((m) => m + 1)
const prevMonth = () => setCurrentMonth((m) => m - 1)

const isInRange = (day, offset = 0) => {
  if (!startDate || !endDate || !day) return false

  const date = new Date(
    currentYear,
    currentMonth + offset,
    day
  )

  return date >= startDate && date <= endDate
}

  const selectTonight = () => {
  const todayDate = new Date()
  todayDate.setHours(0, 0, 0, 0)

  const tomorrow = new Date(todayDate)
  tomorrow.setDate(todayDate.getDate() + 1)

  setStartDate(todayDate)
  setEndDate(tomorrow)
  setShowCal(false)
}

const selectTomorrowNight = () => {
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  start.setDate(start.getDate() + 1)

  const end = new Date(start)
  end.setDate(start.getDate() + 1) 

  setStartDate(start)
  setEndDate(end)
  setShowCal(false)
}

const normalizeToday = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

const selectThisWeekend = () => {
  const today = normalizeToday()
  const day = today.getDay() 

  let friday = new Date(today)

  if (day <= 4) {
    friday.setDate(today.getDate() + (5 - day))
  } else if (day === 5) {
    friday = today
  } else if (day === 6) {
    friday = today
  } else {
    friday.setDate(today.getDate() + 5)
  }

  const saturday = new Date(friday)
  saturday.setDate(friday.getDate() + 1)

  setStartDate(friday)
  setEndDate(saturday)
  setShowCal(false)
}

const selectNextWeekend = () => {
  const today = normalizeToday()
  const day = today.getDay()

  const daysUntilNextFriday =
    day <= 5 ? 12 - day : 11

  const friday = new Date(today)
  friday.setDate(today.getDate() + daysUntilNextFriday)

  const saturday = new Date(friday)
  saturday.setDate(friday.getDate() + 1)

  setStartDate(friday)
  setEndDate(saturday)
  setShowCal(false)
}


useEffect(() => {
  const handler = (e) => {
    if (calRef.current && !calRef.current.contains(e.target)) {
      setShowCal(false)
    }
  }

  document.addEventListener("mousedown", handler)
  return () => document.removeEventListener("mousedown", handler)
}, [])

const [open, setOpen] = useState(false)
const [adults, setAdults] = useState(1)
const [children, setChildren] = useState(0)
const [rooms, setRooms] = useState(1)
const guestRef = useRef(null)

useEffect(() => {
  const handler = (e) => {
    if (guestRef.current && !guestRef.current.contains(e.target)) {
      setOpen(false)
    }
  }

  document.addEventListener("mousedown", handler)
  return () => document.removeEventListener("mousedown", handler)
}, [])





  
  


  useEffect(() => {
    const rotateInterval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 1200);
    return () => clearInterval(rotateInterval);
  }, []);

  useEffect(() => {
    function handleClick(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const displayedLocations =
    query.trim() === ""
      ? popular
      : allocations.filter(
          (loc) =>
            loc.name.toLowerCase().includes(query.toLowerCase()) ||
            loc.sub.toLowerCase().includes(query.toLowerCase())
        );

  return (
    <div className="w-[74%] bg-gray-100 p-4">
      <h1 className="text-[25px] font-bold mt-[50px]">
        Save up to 45% on your next hotel stay
      </h1>
      <h1 className="text-[16px] mb-[50px]">
        We compare hotel prices from over 100 sites
      </h1>

      <div className="w-full h-[65px] bg-white rounded-[13px] flex items-center shadow-[0_0_28px_3px_rgba(0,0,0,0.25)]">
        
        <div
          ref={boxRef}
          className="w-[40%] h-[62px] relative flex items-center justify-center max-w-md rounded-[13px]"
        >
          
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            className="w-[97%] rounded-[12px] h-[54px] pl-10 pr-10 py-2 outline-none hover:bg-gray-200 flex items-center justify-center"
            placeholder={focused ? "Where to?" : ""}
          />

          
          <IoSearch className="absolute left-3 top-1/2 text-[23px] transform -translate-y-1/2 text-black" />

        
          {query && (
            <MdOutlineCancel
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-[20px] text-gray-500 hover:text-gray-800"
              onClick={() => setQuery("")}
            />
          )}

            {(query === "" && !focused) && (
            <div className="absolute left-[50px] top-2 pointer-events-none text-gray-600">
              <p className="text-xs mb-[3px]">{texts[index]}</p>
              <p className="text-[14px] text-black -mt-0.5 font-bold">Where to?</p>
              <div></div>
            </div>
          )}

           {(focused || query !== "") && (
            <p className="absolute left-[40px] top-1 text-xs text-gray-500 px-1 pointer-events-none">
              {texts[index]}
            </p>
          )}


         

         
          {focused && (
            <div className="absolute bg-white shadow-lg left-0 mt-1 border rounded-[10px] scrollbar-hide top-full p-3 z-10 w-[115%] max-h-80 overflow-y-auto">
              <p className="w-full bg-gray-100 h-[43px] flex items-center pl-[55px] top-0 absolute text-[14px] left-0 font-bold mb-2">
                Popular Destinations
              </p>

              {displayedLocations.map((loc, i) => (
                <div
                  key={i}
                  className={`py-2 px-3 cursor-pointer hover:bg-gray-100 rounded-[10px] ${
                    i === 0 ? "mt-12" : ""
                  }`}
                  onClick={() => {
                    setQuery(loc.name);
                    setFocused(false);
                  }}
                >

                  <p className="text-[16px] font-medium flex items-center gap-2">
                    <IoLocationOutline className="text-blue-400 text-[20px]" />
                    {loc.name}
                  </p>
                  <p className="text-[14px] pl-[25px] text-gray-500">{loc.sub}</p>
                </div>
              ))}
            </div>
          )}
        </div>
       <div className="w-[21%] h-[62px]" ref={calRef}>
  <div className="relative h-[62px] flex items-center justify-center">
    <div className="absolute left-[41px] top-2 pointer-events-none  text-gray-600">
      <p className="text-[12px]">Check-in/out</p>
    </div>

    <input
      readOnly
      value={
        startDate && endDate
          ? `${format(startDate)} - ${format(endDate)}`
          : startDate
          ? format(startDate)
          : ""
      }
      placeholder="Select dates"
      onFocus={() => setShowCal(true)}
      className="w-[95%] h-[54px] pl-[42px] pt-[20px] p-2 rounded-[13px] hover:bg-gray-200 cursor-pointer font-bold text-[14px]"
    />

    {showCal && (
      <div className="absolute top-full right-[-250px] h-[380px] bg-white border rounded-[13px] shadow-lg p-3 mt-2 z-50 w-[650px] flex gap-2">
        {[0, 1].map((offset) => {
          const month = currentMonth + offset
          const year = currentYear + Math.floor(month / 12)
          const modMonth = (month + 12) % 12
          const days = getDaysinMonth(modMonth, year)

          return (
            <div key={offset} className="w-1/2">
              <div className="flex justify-between items-center mb-2">
                {offset === 0 && (
                  <button onClick={prevMonth}><FaAngleLeft /></button>
                )}

                <div className="font-bold mr-[85px]">
                  {months[modMonth]} {year}
                </div>

                {offset === 1 && (
                  <button onClick={nextMonth}><FaAngleRight /></button>
                )}
              </div>

              <div className="grid grid-cols-7 text-center text-sm font-semibold text-gray-600 mb-1 bg-gray-200 p-2.5 rounded-[10px]">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 text-center gap-1">
                {days.map((day, i) => {
                  const past = isPastDay(day, offset)

                  return (
                    <div
                      key={i}
                      onClick={() => selectDay(day, offset)}
                      className={`h-10 flex items-center justify-center rounded
                        ${past ? "text-gray-300 text-sm cursor-not-allowed" : "cursor-pointer text-"}
                        ${isInRange(day, offset) ? "bg-blue-600 rounded-[100%] text-white text-sm font-extrabold" : "font-medium"}
                      `}
                    >
                      {day || ""}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
        <div className="w-[648px] h-[40px] right-[0px] mt-[320px] absolute flex items-center justify-center gap-2.5">
                <button onClick={selectTonight} className="h-[28px] w-[15%] border-1 border-gray-400 flex text-[14px] font-medium items-center justify-center gap-1 rounded-[13px]"><FaCalendarDay className="" />Tonight</button>
                <button onClick={selectTomorrowNight} className="h-[28px] w-[23%] border-1 border-gray-400 flex text-[14px] font-medium items-center justify-center gap-1 rounded-[13px]"><FaCalendarDay className="" />Tomorrow night</button>
                <button onClick={selectThisWeekend} className="h-[28px] w-[23%] border-1 border-gray-400 flex text-[14px] font-medium items-center justify-center gap-1 rounded-[13px]"><FaCalendarDay className="" />This weekend</button>
                <button onClick={selectNextWeekend} className="h-[28px] w-[23%] border-1 border-gray-400 flex text-[14px] font-medium items-center justify-center gap-1 rounded-[13px]"><FaCalendarDay className="" />Next weekend</button>
              </div>
      </div>
    )}
  </div>
</div>

     
        <div className="relative w-[40%]" ref={guestRef}>

      
      <div
        onClick={() => setOpen(true)}
        className="h-[62px] rounded-[13px] cursor-pointer flex items-center justify-between px-4 hover:bg-gray-100"
      >
        <div className="flex items-center gap-3">
          <FaUserLarge className="text-[18px]" />
          <div>
            <div className="text-[12px] text-gray-600">Guests and rooms</div>
            <div className="text-[14px] font-bold">
              {adults + children} Guests, {rooms} Room
            </div>
          </div>
        </div>

        <button className="h-[36px] px-5 rounded-[10px] bg-blue-600 text-white font-semibold text-[14px]">
          Search
        </button>
      </div>

      {open && (
        <div className="right-[75px] absolute top-full mt-2 w-[350px] bg-white transition-all duration-300 ease-out h-[330px] border rounded-[13px] shadow-lg p-4 z-50">

          <div className="flex items-center justify-between py-3">
            <span className="font-bold text-[15px]">Adults</span>
            <div className="flex items-center gap-3">
              <button
                disabled={adults === 1}
                onClick={(e) => {
                  e.stopPropagation()
                  setAdults(adults - 1)
                }}
                className={`w-9 h-9 rounded-full border flex items-center justify-center text-[30px]
                  ${adults === 1 ? "opacity-30 cursor-not-allowed border-blue-500 text-blue-500" : "hover:text-gray-950 hover:border-blue-950 border-blue-700 text-blue-700"}
                `}
              >
                −
              </button>
              <div className="w-10 h-9 border border-gray-300 rounded-sm text-center font-bold flex items-center justify-center">{adults}</div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setAdults(adults + 1)
                }}
                className="w-9 h-9 text-[30px] font-medium rounded-full border hover:text-gray-500 hover:border-blue-950 flex items-center justify-center border-blue-700 text-blue-700"
              >
                +
              </button>
            </div>
          </div>

          
          <div className="flex items-center justify-between py-3">
            <span className="font-bold text-[15px]">Children</span>
            <div className="flex items-center gap-3">
              <button
                disabled={children === 0}
                onClick={(e) => {
                  e.stopPropagation()
                  setChildren(children - 1)
                }}
                className={`w-9 h-9 rounded-full border flex items-center justify-center text-[30px]
                  ${children === 0 ? "opacity-30 cursor-not-allowed border-blue-500 text-blue-500" : "hover:bg-gray-100 border-blue-700 text-blue-700 hover:text-gray-500 hover:border-blue-950"}
                `}
              >
                −
              </button>
              <div className="w-10 h-9 border border-gray-300 rounded-sm text-center font-bold flex items-center justify-center">{children}</div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setChildren(children + 1)
                }}
                className="w-9 h-9 text-[30px] font-medium rounded-full border hover:text-gray-500 hover:border-blue-950 flex items-center justify-center border-blue-700 text-blue-700"
              >
                +
              </button>
            </div>
          </div>

          
          <div className="flex items-center justify-between py-3">
            <span className="font-bold text-[15px]">Rooms</span>
            <div className="flex items-center gap-3">
              <button
                disabled={rooms === 1}
                onClick={(e) => {
                  e.stopPropagation()
                  setRooms(rooms - 1)
                }}
                className={`w-9 h-9 rounded-full border flex items-center justify-center text-[30px]
                  ${rooms === 1 ? "opacity-30 cursor-not-allowed border-blue-500 text-blue-500" : "hover:bg-gray-100 border-blue-700 text-blue-700 hover:text-gray-500 hover:border-blue-950"}
                `}
              >
                −
              </button>
              <div className="w-10 h-9 border border-gray-300 rounded-sm text-center font-bold flex items-center justify-center">{rooms}</div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setRooms(rooms + 1)
                }}
                className="w-9 h-9 text-[30px] font-medium rounded-full border hover:text-gray-500 hover:border-blue-950 flex items-center justify-center border-blue-700 text-blue-700"
              >
                +
              </button>
            </div>
          </div>

          
          <div className="pt-3 mt-3 border-t">
            <div className="w-full h-fit flex mt-[-12px] items-center justify-between p-2.5">
              <div className="text-[14px] font-bold" >
                <h1>Pet friendly</h1>
                <h1 className="font-medium">Only show stays that allow pets</h1>
              </div>
              <input className="h-5 w-5 rounded-sm border border-gray-300" type="checkbox" />
            </div>
            <div className="flex mt-[12px] justify-between items-center h-fit w-full">
             <button
              onClick={(e) => {
                e.stopPropagation()
                setAdults(1)
                setChildren(0)
                setRooms(1)
              }}
              className="text-[15px] font-bold text-gray-600 hover:underline"
            >
              RESET
            </button>
            <button className="h-[37px] w-[100px] rounded-[8px] font-bold text-[14px] text-white bg-blue-700">Apply</button>
            </div>
            
          </div>

        </div>
      )}
    </div>

      </div>
      <div className="h-[40px] w-full mt-[70px] flex items-center justify-between">
      <img src="hotellocation.png" className="w-[11.5%] h-[17px]" />
      <img src="https://imgcy.trivago.com/image/upload/hardcodedimages/mpm-localised-logos-dark/3340.png" className="w-[9.5%] h-[17px]" />
      <img src="https://imgcy.trivago.com/image/upload/hardcodedimages/mpm-localised-logos-dark/395.png" className="w-[5.5%] h-[17px]"></img>
      <img src="https://imgcy.trivago.com/image/upload/hardcodedimages/mpm-localised-logos-dark/2564.png" className="w-[5.5%] h-[17px]"></img>
      <img src="https://imgcy.trivago.com/image/upload/hardcodedimages/mpm-localised-logos-dark/14.png" className="w-[5.5%] h-[17px]"></img>
      <img src="https://imgcy.trivago.com/image/upload/hardcodedimages/mpm-localised-logos-dark/634.png" className="w-[7.5%] h-[17px]"></img>
      <img src="https://imgcy.trivago.com/image/upload/hardcodedimages/mpm-localised-logos-dark/2652.png" className="w-[7.5%] h-[17px]"></img>
      <h1 className="text-[12px] text-gray-600">+ 100 more</h1>
      </div>
    </div>
  );
}

export default Hfisthold;
