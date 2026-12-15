import Script from "next/script";
import DoodleSection from "@/components/ui/DoodleSection";

export default function SocialFeed() {
  return (
    <DoodleSection className="social-feed">
      <img className="doodle social-feed__doodle social-feed__doodle--moon" src="/assets/images/moon.svg" alt="" />
      <div className="container">
        <div className="social-feed__head">
          <div className="text-center text-lg-start">
            <span className="section-eyebrow d-block">Latest Posts</span>
            <h2 className="section-title">Follow Us on Social Media</h2>
          </div>

          <div className="d-flex gap-2">
            <a className="social-pebble social-pebble--pink" href="https://www.instagram.com/momspopstots" aria-label="Instagram" target="_blank"><img src="/assets/images/instagram.svg" alt="" width={20} height={20} /></a>
            <a className="social-pebble social-pebble--blue" href="https://www.facebook.com/profile.php?id=61586565530340" aria-label="Facebook" target="_blank"><img src="/assets/images/facebook.svg" alt="" width={20} height={20} /></a>
            <a className="social-pebble social-pebble--green" href="https://chat.whatsapp.com/HaNgqGUfrH1LaOrak1SJhD" aria-label="WhatsApp" target="_blank"><img src="/assets/images/whatsapp.svg" alt="" width={20} height={20} /></a>
            <a className="social-pebble social-pebble--yellow" href="https://www.linkedin.com/company/moms-pops-tots/" aria-label="Linkedin" target="_blank"><img src="/assets/images/linkedin.svg" alt="" width={20} height={20} /></a>
          </div>
        </div>

        {/* Instagram feed (Elfsight widget): the script finds this div by its class and fills it */}
        <div className="social-feed__embed">
          <div className="elfsight-app-d5bee518-c67d-4935-a768-ff6c74708d62" data-elfsight-app-lazy />
        </div>
        <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
      </div>
    </DoodleSection>
  );
}
