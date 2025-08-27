import React from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import one from "../../assets/banner_part.png"
import two from "../../assets/startup (1).png"
import card from "../../assets/Group 1.png"
import "./banner.css"
const Banner = () => {
  return (
    <div className='banner'>
        <section>
            <Container>
                <Row>
                    <Col lg={5}>
                   <div style={{paddingTop:'191px',paddingBottom:''}}>
                     <img src={two} alt="" />
                    <h1 style={{fontWeight:'400px',fontSize:"36px" ,paddingTop:'35px',paddingBottom:'32px',width:'468px'}}>Empowering startups to fuel
their business growth</h1>
                     <p style={{width:'529',paddingBottom:'',fontSize:'18px',fontWeight:'300'}}>Eu posuere mi sed purus proin quisque molestie. Ut amet, at amet,
 velit 

nibh arcu eu. Id sem varius malesuada tincidunt sodales.</p>
                    <Button style={{padding:'9px 23px 9px 33px',background:'#EA580C'}}>Get Start Now</Button>
                   </div>
                    
                    </Col>
                    <Col lg={{span:5,offset:2}} >
                    <img style={{paddingTop:'94px',paddingRight:'17px',paddingBottom:'143px'}} src={one} className='w-100' alt="" />
                    </Col>
                </Row>


                {/* ======================================================================
                
                ==========================================================================*/}

                <Row style={{marginBottom:'139px'}}>
                    <Col lg={4} sm={12}>
                   <div className='card_one'> 
                     <img className='w-100' src={card} alt="" />
                   </div>
                    </Col>

                     <Col lg={4} sm={12}>
                    <div className='card_one'> 
                     <img className='w-100' src={card} alt="" />
                   </div>
                    </Col>

                     <Col lg={4}>
                    <div className='card_one'> 
                     <img className='w-100' src={card} alt="" />
                   </div>
                    </Col>

                </Row>
            </Container>
        </section>
    </div>
  )
}

export default Banner