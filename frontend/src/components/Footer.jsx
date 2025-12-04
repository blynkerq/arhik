export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#f3f4f6',
      padding: '32px 0',
      marginTop: '48px'
    }}>
      <div className="container" style={{
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h3 style={{ fontWeight: 'bold', fontSize: '18px' }}>Contact</h3>
          <p>+7 (499) 350-66-04</p>
          <p>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
          <p>Working Hours: 24 hours a day</p>
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h3 style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '8px' }}>Map</h3>
           
            <img
              src="http://localhost:3333/category_img/map.png"
              alt="Map"
              style={{
                borderRadius: '8px',
                border: '3px solid #9ca3af'
              }}
            />
          </div>
          <div style={{ textAlign: 'right' }}>
            <h3 style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '8px' }}>Social</h3>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                backgroundColor: '#d1d5db',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6b7280'
              }}>f</div>
              <div style={{
                width: '32px',
                height: '32px',
                backgroundColor: '#d1d5db',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6b7280'
              }}>t</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}