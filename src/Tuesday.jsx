import React from 'react'
import { useLocation } from 'react-router-dom'

function Tuesday() {
   let location = useLocation();
   console.log()


  return (
    <div className='h-screen flex p-3 gap-4 bg-[tan]'>
        <nav className='w-[20%] bg-black rounded-xl text-white grid place-items-center'>
            <ol className='flex flex-col gap-6'>
                <li className='hover:text-[25px] hover:font-bold'>Profile</li>
                <li className='hover:text-[25px] hover:font-bold'>Notification</li>
                <li className='hover:text-[25px] hover:font-bold'>Settings</li>
            </ol>
        </nav>
        <main className='w-[80%]'>
            <h1 className='text-3xl font-extrabold'>Welcome back, <span className=' font-bold text-white text-4xl italic'>{location.state.username}</span></h1>
            <p className='font-semibold mt-[25px]'>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum velit quibusdam cum dolore soluta, vel qui, quas nam aut optio iure consequatur! Ipsam ducimus doloribus exercitationem illo similique inventore doloremque. Quia autem repellendus alias adipisci ad aut facilis temporibus officiis veritatis corporis pariatur consequuntur consequatur architecto possimus doloremque placeat mollitia molestiae, ratione sint similique beatae! Repellat, magni? Labore non aliquam soluta maiores reiciendis quasi, commodi sunt incidunt, pariatur nesciunt ut reprehenderit, aut laborum? Voluptatibus perferendis sapiente praesentium perspiciatis nemo vitae, minima ipsum ab eum! Labore rerum sit soluta, nihil pariatur ipsa laboriosam explicabo voluptatum error eos aspernatur facere. Neque illo vel nobis velit natus! Rem impedit corrupti vitae ipsam voluptates? Voluptate eos deleniti hic molestiae cumque quod, dolorem cupiditate nostrum, perspiciatis aliquam suscipit obcaecati tempora sequi earum neque temporibus veritatis accusamus ipsa? Distinctio autem ex minima aut. Eum sed doloremque eveniet vel porro alias, voluptates tempore rem beatae soluta asperiores harum deserunt sapiente, reiciendis libero atque, aperiam corrupti cumque aliquam magnam similique laudantium laborum! Deserunt sapiente odit excepturi ab obcaecati at officia esse aut incidunt omnis repellat suscipit ducimus consectetur, fugit nam rerum minus explicabo ex in ullam minima voluptatem doloremque impedit facere. Saepe nam quas placeat delectus quasi dolor.. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam ipsam aliquam, iusto illo id corporis nihil sapiente culpa perspiciatis odit obcaecati eveniet impedit fugiat ut, labore sed dolor reiciendis sint! Illo, harum corporis, enim suscipit natus porro error maiores praesentium facilis voluptates libero doloribus ipsa, modi provident nihil impedit fugiat. Quis atque deserunt aperiam nulla et voluptatum eveniet at necessitatibus officiis, tempore vero voluptas quaerat inventore eum asperiores quas mollitia magnam velit reprehenderit dolores! Odio, explicabo nobis recusandae iusto facere voluptas optio porro alias deserunt quae. Rerum sint velit autem, error necessitatibus fuga, nobis quisquam magni odio maiores voluptas rem eligendi tenetur ipsum architecto obcaecati. At, asperiores ad ratione ducimus sunt enim ab est cupiditate consectetur error iste unde possimus sit rerum, aspernatur repellendus impedit sed dolorem. Itaque quisquam minima sunt rerum voluptas! Quasi quaerat consequuntur voluptas minima, in laborum tempore velit tempora delectus illum saepe ullam corporis dolore et recusandae provident nostrum dolor voluptatem molestiae possimus veniam rem. Ex sequi quia ratione quisquam, at dolorum commodi ab cumque ipsa dolorem nostrum qui quaerat ipsum praesentium est dicta assumenda laborum dolores quae modi deleniti. Ratione nemo voluptate rerum magni, sapiente autem alias.
            </p>
        </main>
    </div>
  )
}

export default Tuesday