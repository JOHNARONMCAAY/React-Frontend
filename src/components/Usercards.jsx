const UserCards = ({users}) =>{
    return(
        <>
            <section className="bg-green-50">
                {users.map((user, index) =>(
                    <div className="p-10 bg-green-50 border-2 border-green-800 mt-3" key={index}>
                        <h5>{user.name}</h5>
                        <h5>{user.email}</h5>
                        <h6>{user.password}</h6>
                    </div>
                ))}
            </section>
        </>
    );
}

export default UserCards;