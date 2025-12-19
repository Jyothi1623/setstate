import Carousel from 'react-bootstrap/Carousel';
function CustomCarousel() {
  return (
    <Carousel>
      <Carousel.Item>
        <img  className=' m-0 w-100 h-20'src="https://img.freepik.com/free-photo/black-friday-elements-assortment_23-2149074075.jpg" text="First slide" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className=' m-0 w-100 h-20' src="https://t4.ftcdn.net/jpg/04/38/79/87/360_F_438798749_GopkooFm29f4eILRYLAlKiD6EfwuxEw4.jpg " text="Second slide"  />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className=' m-0 w-100 h-20' src="https://www.monsterinsights.com/wp-content/uploads/2019/11/breathtaking-online-shopping-statistics-you-never-knew.png" text="Third slide" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CustomCarousel;