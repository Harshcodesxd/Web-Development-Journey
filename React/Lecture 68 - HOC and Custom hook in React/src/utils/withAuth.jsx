function WithAuth(Component) {
  return function (props) {
    // console.log(props);
    let isLoggedIn = true;
    if(isLoggedIn) {
        
        let newProps = props
        return <Component {...newProps}/>;
    }
    return <p>Please Login to access the dashboard</p>;
  };
}

export default WithAuth;
