import  Scatter from "./Scatter/Scatter"
import  Contour from "./Contour/Contour"

export default function App()
{
  let type = 'Scatter'

  if (type === 'Scatter')
  {
    return <Scatter />
  }
  else if (type === 'Contour')
  {
    return <Contour />
  }
  else
  {
    return <div>Not implemented!</div>
  }
}