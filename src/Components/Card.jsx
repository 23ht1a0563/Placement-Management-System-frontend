export default function Card({ children, style }) {
  return (
    <div style={{
      background: '#112240', 
      padding: '20px', 
      borderRadius: '10px', 
      border: '1px solid #64ffda',
      color: 'white', // I DI ADD CHEY
      textAlign: 'center',
      ...style
    }}>
      {children}
    </div>
  )
}