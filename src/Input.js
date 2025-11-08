import colorNames from 'colornames'
import React from 'react'

const Input = ({colorName, setColorName, colorHex, setColorHex, bgColor, setBgColor}) => {
    return (
        <form className='SquareForm' onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="SqurareData">Color Type</label>
            <input
                type="text"
                id='SquareInput'
                autoFocus
                placeholder='Color Picker'
                value={colorName}
                onChange={(e) => {setColorName(e.target.value)
                    setColorHex(colorNames(e.target.value))
                }
                }
            />

            <button type='button' onClick={() => setBgColor(!bgColor)} className='ischange'>Change Text Color</button>
        </form>
    )
}

export default Input