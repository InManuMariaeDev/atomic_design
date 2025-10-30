import { Link } from "react-router-dom";

const Image = ({ src, alt,classname="" }) => (

    <img src={src} alt={alt} className={classname} />

);

export default Image;
