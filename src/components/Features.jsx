import React from 'react'

const Features = () => {
  return (
    <>
      <section className="feature feature-left">
        <div className="feature-image">
          <video autoPlay loop muted playsInline width="500" height="400">
            <source src="/Screen%20Recording%202025-10-27%20203133.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="feature-content">
          <h2 className="feature-title">Make your group chats more fun</h2>
          <p className="feature-description">
            Use custom emoji, stickers, soundboard effects and more to add your personality to your voice, 
            video, or text chat. Set your avatar and a custom status, and write your own profile to show up 
            in chat your way.
          </p>
        </div>
        <div className="got-character">
          <img src="/breanne.png" alt="Brienne of Tarth" />
        </div>
      </section>

      <section className="feature feature-right">
        <div className="feature-image">
          <video autoPlay loop muted playsInline width="500" height="400">
            <source src="/second_vid.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="feature-content">
          <h2 className="feature-title">Stream like you're in the same room</h2>
          <p className="feature-description">
            High quality and low latency streaming makes it feel like you're hanging out on the couch with 
            friends while playing a game, watching shows, looking at photos, or idk doing homework or something.
          </p>
        </div>
        <div className="got-character">
          <img src="/Daneares.png" alt="Daenerys Targaryen" />
        </div>
      </section>

      <section className="feature feature-left">
        <div className="feature-image">
          <video autoPlay loop muted playsInline width="500" height="400">
            <source src="/Third.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="feature-content">
          <h2 className="feature-title">Hop in when you're free, no need to call</h2>
          <p className="feature-description">
            Easily hop in and out of voice or text chats without having to call or invite anyone, so your 
            party chat lasts before, during, and after your game session.
          </p>
        </div>
        <div className="got-character">
          <img src="/jon.png" alt="Jon Snow" />
        </div>
      </section>

      <section className="feature feature-right">
        <div className="feature-image">
          <video autoPlay loop muted playsInline width="500" height="400">
            <source src="/fourth.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="feature-content">
          <h2 className="feature-title">See who's around to chill</h2>
          <p className="feature-description">
            See who's around, playing games, or just hanging out. For supported games, you can see what modes 
            or characters your friends are playing and directly join up.
          </p>
        </div>
        <div className="got-character">
          <img src="/Tyrion.png" alt="Tyrion Lannister" />
        </div>
      </section>

      <section className="feature feature-left">
        <div className="feature-image">
          <video autoPlay loop muted playsInline width="500" height="400">
            <source src="/Screen%20Recording%202025-10-27%20203133.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="feature-content">
          <h2 className="feature-title">Always have something to do together</h2>
          <p className="feature-description">
            Watch videos, play built-in games, listen to music, or just scroll together and spam memes. 
            Seamlessly text, call, video chat, and play games, all in one group chat.
          </p>
        </div>
        <div className="got-character">
          <img src="/breanne.png" alt="Brienne of Tarth" />
        </div>
      </section>

      <section className="feature feature-right">
        <div className="feature-image">
          <video autoPlay loop muted playsInline width="500" height="400">
            <source src="/last.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="feature-content">
          <h2 className="feature-title">Wherever YOU GAME, HANG OUT HERE</h2>
          <p className="feature-description">
            On your PC, phone, or console, you can still hang out on Discord. Easily switch between devices 
            and use tools to manage multiple group chats with friends.
          </p>
        </div>
        <div className="got-character">
          <img src="/Daneares.png" alt="Daenerys Targaryen" />
        </div>
      </section>
    </>
  )
}

export default Features
