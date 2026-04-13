function UserAgreeing({IsLoggedIn,username}) {
  if ({IsLoggedIn}) {
    return <h1>{username}</h1>;
  }

}
export default UserAgreeing;