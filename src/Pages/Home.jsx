import Button from '../components/Button'

function Home() {
  return (
    <div style={{textAlign: 'center', marginTop: '50px'}}>
      <h1>Welcome to Placement Management System</h1>
      <p>Manage Students, Companies and Placement Drives Easily</p>
      <Button text="Get Started" onClick={() => window.location.href='/dashboard'} />
    </div>
  )
}
export default Home