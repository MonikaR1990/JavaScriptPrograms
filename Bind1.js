function drive()
{
    console.log(this.name, " is druvung the bus");
}

let driver = 
{
    name: "Deepak",
    start: function()
    {
        setTimeout(drive.bind(this), 1000);
    }
};

drive();

driver.start();


function sing()
{
    console.log(this.name, " is singing ");
}

let singer = 
{
    name: "AR Rahman",
    startShow: function()
    {
       setTimeout(sing.bind(this), 2000);
    }

}
singer.startShow();