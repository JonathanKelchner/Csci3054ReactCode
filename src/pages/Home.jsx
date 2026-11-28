export default function Home() { /* returns my html for the home page that I had in my project 5 */
  return (
    <main>
        <img id="home_img1" src="img/Asashoryu_fight_Jan08.JPG" alt="Wrestler Asashoryu fighting against Kotoshogiku at the January Tournament 2008" />
        <h2>Welcome!</h2>
        <p>Welcome to my Csci 3054 Final Project about sumo, where I will be delving into the wonderful world of this fascinating and entertaining sport to teach you all about it!</p>
        <h2>A Brief Introduction</h2>
        <p>Sumo, which literally translates to "striking one another", is a form of full-contact wrestling that originated in Japan. It is only practiced professionally in Japan and is considered Japan's national sport. While the sport started being practiced in its current form in the 1600s, it actually was first mentioned in writing in the 700s; back then, sumo was more of a spiritual ritual than a sport, but there are still some ritualistic and ceremonial roots that have stayed with sumo as it grew into a proper sport, such as the throwing of salt into the dohyo (the circular ring on which sumo bouts take place). The governing body of pro sumo is the Japanese Sumo Association, commonly referred to as the JSA; in addition to maintaining the rules and traditions of sumo, the JSA also dictates how the wrestlers live, which is in communal sumo training stables where the wrestlers live a highly regimented life of training and eating.</p>
        <div className="img_container">
            <img id="home_img2" src="img/Grand-Kanjin-Sumo-Tournament-by-Utagawa-Kunisada-1846.png" alt="A nishiki-e (woodblock print) of the Kanjin Grand Sumo Tournament during the Edo period" />
            <img id="home_img3" src="img/Azumafuji_vs_Tochinishiki_1953-10-29.jpg" alt="Wrestler Azumafuji throwing wrestler Tochinishiki to the ground using an overarm throw" />
            <img id="home_img4" src="img/Ryogoku_Kokugikan_Tsuriyane_05212006.jpg" alt="The tsuriyane (raised roof) inside of the Ryogoko Kokugikan in Tokyo" />
        </div>
    </main>
  );
}