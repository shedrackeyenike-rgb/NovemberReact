import React from 'react'

function Header() {
  return (
    <div className='logo'>
        <div className='word'>Logo</div>
        <div>
            <ol className='ol'>
                <li><a href="">Home</a></li>
                <li><a href="">About</a></li>
                <li><a href="">Contact</a></li>
            </ol>
        </div>
    </div>
  )
}

export default Header