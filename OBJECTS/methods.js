// Methods are functions stored in an object property
const rectangle = {
    Width: 10,
    height: 5,
    area: function(){
     console.log(this.Width * this.height);
    }
};
rectangle.area();