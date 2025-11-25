import { Link } from 'react-router-dom';
function Button({children ,disabled,to, type ,onClick}) { 
const base = 
` text-sm inline-block  font-semibold uppercase 
  tracking-wide rounded-full
 transition-colors duration-300
  focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2
  disabled:cursor-not-allowed `;
  
  const style={
    primary: base + ' bg-yellow-400 text-stone-800 px-4 py-3 md:px-6 md:py-4  hover:bg-yellow-300',
    small: base + '   hover:bg-yellow-300 bg-yellow-400 text-stone-800 px-4 py-2 text-xs md:px-5 md:py-2.5 ',
    secondary: base + '  px-4 py-3 md:px-6 md:py-4 text-sm border-2 border-stone-300  text-stone-400 hover:bg-stone-300  hover:text-stone-800 focus:ring-stone-300 focus:bg-stone-300',
    round: base + '  hover:bg-yellow-300 bg-yellow-400 text-stone-800 px-2.5 py-1 text-sm md:px-3.5 md:py-2 ' 
  }
  // bg-stone-800 text-stone-200
  if(to){
    return <Link className={style[type]} to={to} >{children}</Link>
  }
  return (
    <button disabled={disabled}  className={style[type]} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
