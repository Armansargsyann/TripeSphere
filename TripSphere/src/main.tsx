import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './rout/rout-config'
import { Provider } from 'react-redux'
import { store } from './app/store'
import '../src/translation/i18nex-config'
createRoot(document.getElementById('root')!).render(
    <Provider store={store}>
<AppRouter/>
    </Provider>
)


