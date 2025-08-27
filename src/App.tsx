import React, { Component } from  'react'
import Increase from './components/Increase'
import InputText from './components/InputText'
import ColorPicker from './components/ColorPicker'
import LoginForm from './components/LoginForm'
import UserList from './components/UserList'
import InputRadio from './components/InputRadio'
import Bai7 from './components/Bai7'
import Bai8 from './components/Bai8'
export default class App extends Component {
  render() {
    const boxStyle: React.CSSProperties = {
      border: '2px solid red',
      padding: '16px',
      marginBottom: '16px'
    }

    return (
      <div>
        <div style={boxStyle}><Increase /></div>
        <div style={boxStyle}><UserList /></div>
        <div style={boxStyle}><LoginForm /></div>
        <div style={boxStyle}><ColorPicker /></div>
        <div style={boxStyle}><InputText /></div>
        <div style={boxStyle}><InputRadio /></div>
        <div style={boxStyle}><Bai7 /></div>
        <div style={boxStyle}><Bai8 /></div>
      </div>
    )
  }
}
