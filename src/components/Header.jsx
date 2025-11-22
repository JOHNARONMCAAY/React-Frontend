const Header = ({name, course}) =>{

    return(
        <>
            <h1 className="text-3xl  bg-green-300 p-5 shadow-2xl text-white text-shadow-2xs hover:bg-green-400 ml text-center">{name}, <span className="ml-100">{course}</span></h1>
            
            
        </>
    );
}

export default Header;