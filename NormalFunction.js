let user =
{
    name: "Deva"
};


function showName()
{
    console.log(this.name)
}


showName(user);
//showName.call(user);


function showReport()
{
    console.log("Patient Name: ", this.name);
}

let patient1 =
{
    name :"Latha"
};

showReport.call(user);

function showBalance()
{
    console.log(this.name, " balance is ", this.balance);
}

let acc1 = 
{
    name: "Bala",
    balance: 5000
};

showBalance.call(acc1);