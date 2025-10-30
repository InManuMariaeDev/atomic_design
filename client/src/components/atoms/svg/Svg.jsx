

const Svg=({className="text-white",d,fill="none",children,viewBox="0 0 6 10",...props})=>{
    return(
                  <svg className={`w-4 h-4 ${className} `} viewBox={viewBox} fill={fill}>
            {children}
          </svg>
    )

}
    export default Svg