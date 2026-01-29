import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import '../App.css'

function RegistrationForm() {
  const [formData, setFormData] = useState({
    jina_la_mwanzo: '',
    jina_la_kati: '',
    jina_la_mwisho: '',
    jinsia: '',
    tarehe_ya_kuzaliwa: '',
    ni_mwana_efatha: false,
    amesoma_madarasa: false,
    amebatizwa_maji: false,
    amepokea_roho_mtakatifu: false,
    nchi_anayotoka: '',
    mkoa_wa_kiefatha: '',
    kituo_eneo: '',
    zone_anayotoka: '',
    cell_anayotoka: '',
    jina_la_mchungaji: '',
    jina_la_askofu: '',
    jina_la_cell_leader: '',
    simu: '',
    email: '',
    mahitaji_malazi: false,
    mahitaji_chakula: false,
    picha_passport: null,
  })
  const [activeEdition, setActiveEdition] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [theme, setTheme] = useState('default')

  useEffect(() => {
    // Fetch active event edition
    axios.get('http://127.0.0.1:8000/api/events/current')
      .then(response => {
        setActiveEdition(response.data)
        // Set theme based on event template
        if (response.data && response.data.event_template_name) {
          setTheme(getThemeForTemplate(response.data.event_template_name))
        }
      })
      .catch(error => console.error('Error fetching event:', error))
  }, [])

  const getThemeForTemplate = (templateName) => {
    const themes = {
      'Kambi Maalumu': 'spiritual',
      'Convention': 'corporate',
      'Youth Camp': 'youth',
      'Family Conference': 'family',
      'Revival Meeting': 'revival'
    }
    return themes[templateName] || 'default'
  }

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const data = new FormData()
    Object.keys(formData).forEach(key => {
      if (formData[key] !== null) {
        data.append(key, formData[key])
      }
    })

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/registrations', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setMessage('Registration successful!')
    } catch (error) {
      setMessage('Registration failed. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`app ${theme}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={`container ${theme}`}
      >
        <h1 className="title">Kambi Maalumu ya Maombi Registration</h1>
        {activeEdition && (
          <div className="event-info">
            <h2>{activeEdition.event_template_name} {activeEdition.year}</h2>
            <p>{activeEdition.location} - {new Date(activeEdition.start_at).toLocaleDateString()} to {new Date(activeEdition.end_at).toLocaleDateString()}</p>
          </div>
        )}
        <form onSubmit={handleSubmit} className="form">
          {/* Form fields with glassmorphism styling */}
          <div className="form-group">
            <label>Jina la Mwanzo</label>
            <input type="text" name="jina_la_mwanzo" value={formData.jina_la_mwanzo} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Jina la Kati</label>
            <input type="text" name="jina_la_kati" value={formData.jina_la_kati} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Jina la Mwisho</label>
            <input type="text" name="jina_la_mwisho" value={formData.jina_la_mwisho} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Jinsia</label>
            <select name="jinsia" value={formData.jinsia} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="Me">Me</option>
              <option value="Ke">Ke</option>
            </select>
          </div>
          <div className="form-group">
            <label>Tarehe ya Kuzaliwa</label>
            <input type="date" name="tarehe_ya_kuzaliwa" value={formData.tarehe_ya_kuzaliwa} onChange={handleChange} required />
          </div>
          {/* Add more fields similarly */}
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Simu</label>
            <input type="tel" name="simu" value={formData.simu} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Nchi Anayotoka</label>
            <input type="text" name="nchi_anayotoka" value={formData.nchi_anayotoka} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Mkoa wa Kiefatha</label>
            <input type="text" name="mkoa_wa_kiefatha" value={formData.mkoa_wa_kiefatha} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Kituo Eneo</label>
            <input type="text" name="kituo_eneo" value={formData.kituo_eneo} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Zone Anayotoka</label>
            <input type="text" name="zone_anayotoka" value={formData.zone_anayotoka} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Cell Anayotoka</label>
            <input type="text" name="cell_anayotoka" value={formData.cell_anayotoka} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Jina la Mchungaji</label>
            <input type="text" name="jina_la_mchungaji" value={formData.jina_la_mchungaji} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Jina la Askofu</label>
            <input type="text" name="jina_la_askofu" value={formData.jina_la_askofu} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Jina la Cell Leader</label>
            <input type="text" name="jina_la_cell_leader" value={formData.jina_la_cell_leader} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Picha Passport</label>
            <input type="file" name="picha_passport" onChange={handleChange} accept="image/*" required />
          </div>
          {/* Checkboxes */}
          <div className="checkbox-group">
            <label>
              <input type="checkbox" name="ni_mwana_efatha" checked={formData.ni_mwana_efatha} onChange={handleChange} />
              Ni Mwana Efatha
            </label>
            <label>
              <input type="checkbox" name="amesoma_madarasa" checked={formData.amesoma_madarasa} onChange={handleChange} />
              Amesoma Madarasa
            </label>
            <label>
              <input type="checkbox" name="amebatizwa_maji" checked={formData.amebatizwa_maji} onChange={handleChange} />
              Amebatizwa Maji
            </label>
            <label>
              <input type="checkbox" name="amepokea_roho_mtakatifu" checked={formData.amepokea_roho_mtakatifu} onChange={handleChange} />
              Amepokea Roho Mtakatifu
            </label>
            <label>
              <input type="checkbox" name="mahitaji_malazi" checked={formData.mahitaji_malazi} onChange={handleChange} />
              Mahitaji Malazi
            </label>
            <label>
              <input type="checkbox" name="mahitaji_chakula" checked={formData.mahitaji_chakula} onChange={handleChange} />
              Mahitaji Chakula
            </label>
          </div>
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="submit-btn"
          >
            {loading ? 'Submitting...' : 'Register'}
          </motion.button>
        </form>
        {message && <p className="message">{message}</p>}
      </motion.div>
    </div>
  )
}

export default RegistrationForm