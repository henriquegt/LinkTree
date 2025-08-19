import React, { useState } from "react";
import SwitchLightDark from "@/components/switchLightDark"
import backgroundLight from '@/assets/images/background-light.jpg';
import backgroundDark from '@/assets/images/background-dark.jpg';
import avatarLight from "@/assets/images/profile-avatar-light.png"
import avatarDark from "@/assets/images/profile-avatar-dark.png"
import iconWhatsapp from "@/assets/images/WhatsApp.webp"
import iconInstagram from "@/assets/images/instagram-logo.png"
import iconLinkedin from "@/assets/images/linkedin-logo.png"
import logoTrendix from "@/assets/images/logoTrendix.png"
import iconCases from "@/assets/images/Cases de Sucesso.png"


const LinkTree: React.FC = () => {

    const [lightDark, setLightDark] = useState(true);

    const toggleLightDark = () => {
        setLightDark(prev => !prev);
    }

    return(
        <div id="background" 
            style={{
                width: '100vw', 
                height: '100vh', 
                backgroundImage: lightDark ? `url(${backgroundDark})` : `url(${backgroundLight})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                display: 'flex', 
                justifyContent: 'center',
                alignItems: 'center'
            }}
        >
            <div id="container"  
                style={{
                    width: '400px', 
                    height: '700px',
                    margin: '0',
                    padding: '14px 18px 0 18px',
                    background: lightDark ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '10px',
                    boxSizing: 'border-box',
                }}
            >
                <div id="profile" 
                    style={{
                        padding: '0', 
                        display:'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center',
                        flexDirection: 'column',
                        gap: '14px', 
                        userSelect: 'none'

                    }}
                >

                    <img 
                        src={lightDark ? ( avatarDark ) : (avatarLight)}
                        alt="Profile Image Henrique Reis"
                        style={{width: '150px', userSelect: 'none'}}
                    />
                    <SwitchLightDark checked={lightDark} onChange={setLightDark} />
                </div>
                <div id="social-links" style={{paddingTop: '14px'}}>
                        <style>
                        {`
                            .card-item {
                                width: 100%;
                                height: 70px;
                                border-radius: 10px;
                            }
                       
                        `}
                         </style>
                        <ul 
                            style={{
                                    margin: '0', 
                                    padding: '0',
                                    display: 'flex',
                                    justifyContent: 'center', 
                                    alignItems: 'center',
                                    flexDirection: 'column',
                                    listStyle: 'none',
                                    gap: '5px'
                            }}
                        >
                                <li 
                                    id="card-instagram" 
                                    className="card-item"
                                    style={{background: `radial-gradient(circle at 0% 0%, #a407f2 0%, #fd096a 33.3%, #fe7103 66.6%, #fd01bd 100%)`,
                                        display:'flex',
                                        justifyContent:'center',
                                        alignItems:'center',
                                        boxSizing:'border-box',
                                        paddingRight:'10px', userSelect: 'none'

                                    }}
                                >
                                <a href="https://www.instagram.com/henrique_reys" target="_blank" style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'row'}}>
                                    <div
                                        style={{ 
                                            width: '25%',
                                            height: '100%',
                                            display: 'flex', 
                                            justifyContent: 'center', 
                                            alignItems: 'center'
                                        }}
                                    >
                                        <img src={iconInstagram} alt="icon whatsapp" style={{width:'65px'}}/>
                                    </div>
                                    <div 
                                        style={{ 
                                            width: '75%', 
                                            height: '100%', 
                                            display: 'flex', 
                                            flexDirection: 'column'
                                        }}
                                    >
                                        <div
                                            style={{
                                                margin: '0',
                                                padding: '0',
                                                width: '100%',
                                                height: '65%',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                color: '#ffffff',
                                                fontFamily: 'Instagram Sans, sans-serif'
                                            }}
                                        >
                                            <h1 style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', fontSize: '30px'}}> 
                                                <strong style={{fontWeight: 'bold', fontSize: '35px', fontFamily: 'Arial, serif'}}>@</strong>
                                                henrique
                                                <strong style={{fontWeight: '600',fontFamily: 'Arial, serif'}}>_</strong>
                                                reys
                                            </h1>
                                        </div>
                                        <div
                                            style={{
                                                margin: '0',
                                                padding: '0',
                                                height: '35%',
                                                display: 'flex', 
                                                justifyContent: 'right', 
                                                alignItems: 'center'
                                            }}
                                        >
                                            <h2 style={{ userSelect: 'none', fontFamily: 'Instagram Sans, sans-serif', fontSize: '20px', color: '#ffffff'}}>
                                                Instagram
                                            </h2>
                                        </div>
                                    </div>
                                    </a>
                                </li>
                                <li 
                                    id="card-whatsapp" 
                                    className="card-item"
                                    style={{background: `linear-gradient(90deg, #23b33a 0%, #23b33a 50%, #00573f 100%)`,
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        boxSizing: 'border-box',
                                        paddingRight: '10px', userSelect: 'none'
                                    }}                                    
                                >
                                <a href="https://wa.me/5582999406842?text=Ol%C3%A1%2C%20vim%20pelo%20seu%20link%20na%20bio%20e%20quero%20mais%20informa%C3%A7%C3%B5es." target="_blank" style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'row'}}>
                                    <div
                                        style={{ 
                                            width: '25%',
                                            height: '100%',
                                            display: 'flex', 
                                            justifyContent: 'center', 
                                            alignItems: 'center'
                                            }}
                                    >
                                        <img src={iconWhatsapp} alt="icon whatsapp" style={{width:'65px'}}/>
                                    </div>
                                    <div 
                                        style={{ 
                                            width: '75%', 
                                            height: '100%', 
                                            display: 'flex', 
                                            flexDirection: 'column'
                                        }}
                                    >
                                        <div
                                            style={{
                                                margin: '0',
                                                padding: '0',
                                                width: '100%',
                                                height: '65%',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                color: '#ffffff',
                                                fontFamily: 'Instagram Sans, sans-serif'
                                            }}
                                        >
                                            <h1 style={{ fontSize: '30px' }}> Aperte aqui </h1>
                                        </div>
                                        <div
                                            style={{
                                                margin: '0',
                                                padding: '0',
                                                height: '35%',
                                                display: 'flex', 
                                                justifyContent: 'right', 
                                                alignItems: 'center'
                                            }}
                                        >
                                            <h2 style={{ userSelect: 'none', fontFamily: 'Instagram Sans, sans-serif', fontSize: '20px', color: '#ffffff'}}>
                                                Whatsapp
                                            </h2>
                                        </div>
                                    </div>
                                    </a>
                                </li>
                                <li
                                    id="card-linkedin" 
                                    className="card-item"
                                    style={{
                                        background: `linear-gradient(90deg, #1E5285 0%, #1B69C2 33.3%, #105093 66.6%, #1E5285 100%)`,
                                        display: 'flex', 
                                        justifyContent: 'center', 
                                        alignItems: 'center', 
                                        boxSizing: 'border-box', 
                                        paddingRight: '10px', userSelect: 'none'
                                    }}
                                >
                                        <a href="https://www.linkedin.com/in/henrique-silva-nascimento-128a50112" target="_blank" style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'row'}}>
                                            <div
                                                style={{ 
                                                    width: '25%',
                                                    height: '100%',
                                                    display: 'flex', 
                                                    justifyContent: 'center', 
                                                    alignItems: 'center'
                                                    }}
                                            >
                                                <img src={iconLinkedin} alt="icon whatsapp" style={{width:'65px'}}/>
                                            </div>
                                            <div style={{ width: '75%', height: '100%', display: 'flex', flexDirection: 'column'}}>

                                                <div style={{ margin: '0', padding: '0', width: '100%', height: '65%', display: 'flex',
                                                    justifyContent: 'center', alignItems: 'center', color: '#ffffff', fontFamily: 'Linkedin Sans, sans-serif'}}>
                                                    
                                                    <h1 style={{ fontSize: '30px' }}>Aperte Aqui</h1>

                                                </div>
                                                <div style={{ margin: '0', padding: '0', height: '35%', display: 'flex', justifyContent: 'right', alignItems: 'center'}}>
                                                    
                                                    <h2 style={{ userSelect: 'none', fontFamily: 'Instagram Sans, sans-serif', fontSize: '20px', color: '#ffffff'}}>
                                                        Linkedin
                                                    </h2>

                                                </div>
                                            </div>
                                        </a>
                                </li>
                                <li 
                                    id="card-reuniao" 
                                    className="card-item"
                                    style={{
                                        background: `radial-gradient(circle at 0% 0%, #065ec6 0%, #065ec6 30%, #1979eb 50%, #2091eb 70%, #2091eb 100%)`,
                                        padding: '10px',
                                        boxSizing: 'border-box', userSelect: 'none'
                                    }}
                                >
                                    <a href="#" style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'row'}}>
                                        <div
                                            style={{ 
                                                width: '25%',
                                                height: '100%',
                                                display: 'flex',
                                                justifyContent: 'center', 
                                                alignItems: 'center'
                                                }}
                                        >
                                            <img src={logoTrendix} alt="icon whatsapp" style={{width:'90px'}}/>
                                        </div>
                                        <div style={{ width: '75%', height: '100%', display: 'flex', flexDirection: 'column'}}>

                                            <div style={{ margin: '0', paddingTop: '5px', paddingBottom: '5px', width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
                                                justifyContent: 'center', alignItems: 'center', color: '#ffffff', fontFamily: 'Instagram Sans, sans-serif', textAlign: 'center'}}>
                                                
                                                <h1 style={{  margin: '0', padding: '0', fontSize: '25px'}}>
                                                    Agende agora uma 
                                                </h1>
                                                <strong style={{ margin: '0', padding: '0', fontSize: '30px', fontFamily: 'Bree Serif, serif', fontWeight: '600'}}>REUNIÃO</strong>

                                            </div>
                                        </div>
                                    </a>
                                </li>
                                <li 
                                    id="card-servicos" 
                                    className="card-item"
                                    style={{background: `linear-gradient(-150deg, #2730d4 25%, #c01238 60%, #c01238 100%)`, userSelect: 'none'}}
                                >
                                    <a href="#" style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'row'}}>
                                        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column'}}>

                                            <div style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
                                                justifyContent: 'center', alignItems: 'center', color: '#ffffff', fontFamily: 'Instagram Sans, sans-serif', textAlign: 'center'}}>
                                                
                                                <h1 style={{  margin: '0', padding: '0', fontSize: '35px', color: '#ffffff'}}>
                                                    Portifólio Profissional
                                                </h1>

                                            </div>
                                        </div>
                                    </a>
                                </li>
                                <li 
                                    id="card-cases-sucess" 
                                    className="card-item"
                                    style={{background: `radial-gradient(circle at 50% 50%, #f4f840 0%, #f4f840 25%, #f1d74b 50%, #f1d74b 75%, #f1d74b 100%)`, userSelect: 'none'}}
                                >
                                    <a href="#" style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'row'}}>
                                        <div
                                            style={{ 
                                                width: '25%',
                                                height: '100%',
                                                display: 'flex',
                                                justifyContent: 'center', 
                                                alignItems: 'center'
                                                }}
                                        >
                                            <img src={iconCases} alt="icon whatsapp" style={{width:'70px'}}/>
                                        </div>
                                        <div style={{ width: '75%', height: '100%', display: 'flex', flexDirection: 'column'}}>

                                            <div style={{ margin: '0', paddingTop: '5px', paddingBottom: '5px', width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
                                                justifyContent: 'center', alignItems: 'center', color: '#ffffff', fontFamily: 'Instagram Sans, sans-serif', textAlign: 'center'}}>
                                                
                                                <h1 style={{  margin: '0', padding: '0', fontSize: '35px', color: '#17292e'}}>
                                                    Cases de Sucesso 
                                                </h1>

                                            </div>
                                        </div>
                                    </a>
                                </li>
                        </ul>
                </div>
                <div id="footer"></div>
            </div>
        </div>
        

    );
};


export default LinkTree