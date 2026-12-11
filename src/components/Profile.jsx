import './Profile.css'
function Profile(props) {
    return (
        <div className="profile-container">
           
            <div>
                <h2 style={{ marginBottom: '10px', color: 'blue' }}>User Information</h2>
                <p>Name: {props.name}</p>
                <p>Email: {props.name.toLowerCase().replace(' ', '.')}@example.com</p>
            </div>
           

        </div>
    );
}

export default Profile;