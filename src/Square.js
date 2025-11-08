import React from 'react'

const Square = ({ colorName, colorHex, bgColor }) => {
    return (
        <main className='SquareBox'>
            <div className='Square' style={{
                backgroundColor: colorName,
                color:bgColor ? "#000":"#fff"
            }}>
                <p className='colorName'>{colorName ? colorName : "empty value"}</p><br />
                <p className='colorHex'>{colorHex ? colorHex : null}</p>
            </div>
        </main>

    )
}

export default Square