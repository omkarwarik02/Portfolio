// @ts-expect-error -- untyped JS module, pending migration
import Profile from './Profile.jsx'
// @ts-expect-error -- untyped JS module, pending migration
import useSmoothScroll from './hooks/useSmoothScroll'


function App () {
  useSmoothScroll()

  return (
    <div>
      <Profile/>

    </div>
  )
}

export default App