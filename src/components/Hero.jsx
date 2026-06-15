import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Hero() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-white">
        <div className="container-fluid">
          <h3 className="logo">YOGA STUDIO</h3>
          <div className="ms-auto">
            <button className="nav-btn" onClick={() => setPage("home")}>Home</button>
            <button className="nav-btn" onClick={() => setPage("about")}>About</button>
            <button className="nav-btn" onClick={() => setPage("counseling")}>Counseling</button>
            <button className="nav-btn" onClick={() => setPage("allyoga")}>Allyoga</button>
            <button className="nav-btn" onClick={() => setPage("faq")}>FAQ</button>
            <button className="nav-btn" onClick={() => setPage("register")}>Register</button>
          </div>
        </div>
      </nav>

      {page === "home" && (
        <div className="container-fluid mt-3 mb-5">
          <div className="hero">
            <div className="overlay">
              <h1>Welcome to Our Yoga Studio</h1>
              <p>Discover the prefect yoga style for your mid, body, and spirit.</p>
            </div>
          </div>

          <h1 className="popular-styles-title">Popular Yoga styles</h1>

          <div className="row text-center px-3">
            <div className="col-md-3">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbf9PMEsIx431s4f0GOCZlzjWVP3f6wudaXw&s" className="img-fluid rounded" alt="Hatha Yoga" />
              <h4 className="style-title">Hatha Yoga</h4>
              <p className="style-desc">A gentle form of yoga that focuses on physical postures and breathing exercises.</p>
              <button className="btn-learn-more">Learn More</button>
            </div>
            <div className="col-md-3">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6gcvkfyLwVeN4VCk_eTnt2ClLymdwj109Gg&s" className="img-fluid rounded" alt="Vinyasa Yoga" />
              <h4 className="style-title">Vinyasa Yoga</h4>
              <p className="style-desc">A dynamic style of yoga that synchronizes movement with breath, creating a flow.</p>
              <button className="btn-learn-more">Learn More</button>
            </div>
            <div className="col-md-3">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxc0G2ytBddD0iIfpSkjvmb-xiNVfEGCaniQ&s" className="img-fluid rounded" alt="Ashtanga Yoga" />
              <h4 className="style-title">Ashtanga Yoga</h4>
              <p className="style-desc">A rigorous and fast-paced style of yoga that follows a specific sequence of poses.</p>
              <button className="btn-learn-more">Learn More</button>
            </div>
            <div className="col-md-3">
              <img src="https://liforme.com/cdn/shop/articles/Navasana_Mission_Jonny_01.png?v=1770914202" className="img-fluid rounded" alt="Bikram Yoga" />
              <h4 className="style-title">Bikram Yoga</h4>
              <p className="style-desc">A series of 26 postures practiced in a heated room to increase flexibility and detoxify the body.</p>
              <button className="btn-learn-more">Learn More</button>
            </div>
          </div>
        </div>
      )}

      {page === "about" && (
        <div className="container mt-4 mb-5">
          <div className="about-banner">
            <div className="about-overlay">
              <h2>About Our Yoga Practice</h2>
              <p>Discover the journey to a healthier and more mindful life with us.</p>
            </div>
          </div>

          <h3 className="mt-4" style={{ color: "#dfa33a" }}>About Yoga</h3>
          <p style={{ color: "#dfa33a" }}>Yoga is a group of physical, mental, and spiritual practices or disciplines which originated in ancient India. Yoga is one of the six Astika (orthodox) schools of Indianphilosophical traditions</p>
          <p className="text-muted">Various styles of yoga combine physical postures,breathing techniques, and meditation or relaxation.</p>
          <p className="text-muted">In today's fast-paced world, yoga provides a way to stay fit, calm, and balanced.</p>

          <div className="row mt-5">
            <div className="col-md-4 mb-3">
              <img src="https://www.gwinnettobgyn.com/wp-content/uploads/2024/12/the-6-most-popular-yoga-workouts-1576787237.jpg" className="w-100 rounded" alt="Yoga 1" />
            </div>
            <div className="col-md-4 mb-3">
              <img src="https://nutritionsource.hsph.harvard.edu/wp-content/uploads/2021/11/pexels-yan-krukov-8436601-copy-scaled.jpg" className="w-100 rounded" alt="Yoga 2" />
            </div>
            <div className="col-md-4 mb-3">
              <img src="https://res.cloudinary.com/hydrow/image/upload/f_auto/w_3840/q_80/v1741895591/Blog/is-yoga-strength-training.jpg" className="w-100 rounded" alt="Yoga 3" />
            </div>
            <div className="col-md-4 mb-3">
              <img src="https://www.nadyoga.org/blog/wp-content/uploads/2023/09/what-is-yoga.jpg" className="w-100 rounded" alt="Yoga 4" />
            </div>
          </div>

          <h4 className="mt-4 text-primary">Our Mission</h4>
          <p className="text-muted">Our mission is to create a peaceful and supportive environment where individuals can explore the practice of yoga and develop a deeper connection with their mind, body, and spirit.</p>
        </div>
      )}

      {page === "counseling" && (
        <div className="container mt-4 mb-5">
          <div className="row g-4">
            {[
              { title: "Individual Yoga Counseling", price: "$50", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=500" },
              { title: "Group Yoga Therapy", price: "$30", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=500" },
              { title: "Online Yoga Consultation", price: "$40", img: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=500" },
              { title: "Individual Yoga Counseling", price: "$50", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=500" },
              { title: "Group Yoga Therapy", price: "$30", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=500" },
              { title: "Online Yoga Consultation", price: "$40", img: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=500" },
              { title: "Individual Yoga Counseling", price: "$50", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=500" },
              { title: "Group Yoga Therapy", price: "$30", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=500" }
            ].map((item, index) => (
              <div className="col-md-3" key={index}>
                <div className="card h-100 text-center">
                  <img src={item.img} className="card-img-top rounded" style={{ height: "160px", objectFit: "cover" }} />
                  <div className="card-body p-2 d-flex flex-column justify-content-between">
                    <p className="card-title fw-bold text-muted small">{item.title}</p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="fw-bold">{item.price}</span>
                      <button className="btn btn-sm btn-info text-white" >View Details</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === "allyoga" &&(
        <div className="container mt-4 mb-5">
          <div className="row g-4">
            {[
              {title: "Mountain Pose (Tadasana)", description:"A foundational standing pose, promoting stability, strength, and awareness of body alignment.", img: "https://cdn.yogajournal.com/wp-content/uploads/2021/10/YJ_Mountain-Pose_Mod-1_Andrew-Clark_2400x1350.png?width=730" },
              {title: "Downward-Facing Dog (Adho Mukha Svanasana)", description:"An energizing pose that stretches the entire body, promotes blood flow, and relieves tension.", img: "https://rishikeshyogavalley.com/wp-content/uploads/2025/11/Tadasana-or-Mountain-Pose.webp" },
              {title: "Warrior I (Virabhadrasana I)", description:"A powerful pose that strengthens the legs, improves balance, and cultivates focus and determination.", img: "https://cdn.yogajournal.com/wp-content/uploads/2021/10/Warrior-1-Pose_Andrew-Clark_2400x1350.jpeg?auto=webp&width=3840&quality=75&fit=cover" },
              {title: "Free Pose (Vrksasana)", description:"A balancing pose that enhances concentration, strengthens the legs and core, and promotes inner peace.", img: "https://nerdymamma.com/wp-content/uploads/2024/12/20-Easy-Yoga-Poses-for-Beginners-with-a-Free-Printable-1.png" },
            ].map((pose,index) => (
              <div className="col-md-3 text-center" key={index}>
                <div className="border p-2 rounded bg-white">
                  <img src={pose.img} className="w-100 rounded" style={{ height: "260px", objectFit: "cover" }}/>
                  <h6 className="text-success fw-bold mt-2" >{pose.title}</h6>
                  <p className="text-secondary px-1" style={{ fontSize: "12px", minHeight: "54px" }}>{pose.description}</p>
                  <button className="btn-learning-more-green rounded mb-1">Learn More</button>
                </div>
              </div>
            ))}
           </div>
        </div>
      )}

      {page}

      <footer className="footer text-center mt-auto">
        <div className="container">
          <p className="m-0 fw-bold small">Contact Us</p>
          <p className="m-0 small">Email: info@yogastudio.com</p>
          <p className="mb-2 small">Phone: +123-456-7890</p>
          <p className="m-0 small" style={{ fontSize: "11px", opacity: 0.75 }}>&copy; 2026 Yoga Studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Hero;