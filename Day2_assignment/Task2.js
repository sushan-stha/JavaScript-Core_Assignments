const user= {
    name: "Sushan",
    login: function() {
        console.log(this.name);
    }
};

const userlogin = user.login.bind(user);
userlogin();