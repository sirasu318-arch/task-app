import React from 'react'
import linesMenu from '../lines-menu.svg'
import clockTimer from '../icon-time-clock-timer-dynamic.svg'
import checkMark from '../icon-checkmark-circle-completed.svg'
import settings from '../icon-settings-gear-custom.svg'
import lineMenuActive from '../lines-menu-active.svg'
import clockTimerActive from '../icon-time-active.svg'
import checkMarkActive from '../icon-checkmark-active.svg'
import settingsActive from '../icon-settings-active.svg'

export default function Nav({ filter, setFilter,filters }) {

    const NAV_ITEMS = [
        { label: "すべて", icon: linesMenu, active: lineMenuActive },
        { label: "進行中", icon: clockTimer, active: clockTimerActive  },
        { label: "完了", icon:checkMark, active: checkMarkActive },
    ]
    return (
        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '12px 0' }}>
            {NAV_ITEMS.map(item => (
                <button
                    key={item.label}
                    type='button'
                    onClick={() => setFilter(item.label)}
                    style={{
                        background: 'none', border: 'none', display: 'flex',
                        alignItems: 'center', cursor: 'pointer'
                    }}
                >
                    <img src={filter === item.label ? item.active : item.icon} alt='' />
                    <span style={{ fontSize: '12px', color: filter === item.label ? '#6366f1' : '#9ca3af' }}>
                        {item.label}
                    </span>
                </button>
            ))}
        </div>
        /*
        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '12px 0'}}>
            <div
                onClick={() => setFilter(filters.all)}
                style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center'
            }}>
                <span><img
                    src={filter === filters.all ? lineMenuActive : linesMenu} alt="menu" />
                </span>
                <span style={{
                    fontSize: '12px',
                    color: filter === filters.all ? '#6366f1' : '#9ca3af'
                }}>
                    {filters.all}
                </span>
            </div>
            <div
                onClick={() => setFilter(filters.active)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span><img src={filter === filters.active ? clockTimerActive : clockTimer} alt='clock'/></span>
                <span style={{ fontSize: '12px', color: filter === filters.active ? '#6366f1' : '#9ca3af' }}>{ filters.active }</span>
            </div>
            <div
                onClick={() => setFilter("完了")}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span><img src={filter === filters.done ? checkMarkActive : checkMark} alt='check' /></span>
                <span style={{ fontSize: '12px', color: filter === filters.done ? '#6366f1' : '#9ca3af' }}>{ filters.done }</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span><img src={settings} alt='settings' /></span>
                <span style={{ fontSize: '12px', color: '#9ca3af' }}>{ filters.settings }</span>
            </div>
        </div> */
    ); 
}
