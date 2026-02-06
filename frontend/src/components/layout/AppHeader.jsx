import { Layout, Select, Space, Button, Modal, Drawer } from 'antd';
import { useCrypto } from '../../context/crypto-context';
import { useEffect, useState } from 'react';
import CoinInfoModal from '../CoinInfoModal';
import AddAssetForm from '../AddAssetForm';


const headerStyle = {
    width: '100%',
    textAlign: 'center',
    height: 60,
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
};

export default function AppHeader(){
    const [select, setSelect] = useState(false);
    const [coin, setCoin] = useState(null);
    const [drawer, setDrawer] = useState(false);
    const [modal, setModal] = useState(false);
    const {crypto} = useCrypto();

    useEffect(()=>{
        const keypress = (event) => {
            if(event.key === '/'){
                setSelect((prev) => !prev);
            }
        }
        document.addEventListener('keypress', keypress);
        return () => document.removeEventListener('keypress', keypress);
    }, [])

    function handleSelect(value) {
        setCoin(crypto.find((c) => c.id === value))
        console.log(value)
        setSelect((prev) => !prev);
        setModal((prev) => !prev);
    }

    const handleCancel = () => {
        setModal(false);
    };

    return (
    <Layout.Header style={headerStyle}>
        <Select
            style={{ width: '250px' }}
            onSelect={handleSelect}
            onClick={() => setSelect((prev) => !prev)}
            open={select}
            value='Press / to open'
            options={crypto.map(coin => ({
                label: coin.name,
                value: coin.id,
                icon: coin.icon,
            }))}
            optionRender={option => (
            <Space>
                <img style={{width: '20px'}} src={option.data.icon} alt={option.data.label} /> {option.data.label}
            </Space>
            )}
        />

        <Button 
            type="primary"
            onClick={() => setDrawer(prev => !prev)}
        >
            Add Asset
        </Button>
        <Modal 
            open={modal} 
            onCancel={handleCancel}
            footer={null}    
        >
            <CoinInfoModal coin={coin}/>
        </Modal>

        <Drawer
            title="Add Asset"
            size='600px'
            closable={{ 'aria-label': 'Close Button' }}
            onClose={() => setDrawer(prev => !prev)}
            open={drawer}
            destroyOnClose
        >
            <AddAssetForm onClose={() => setDrawer(false)}/>
        </Drawer>

    </Layout.Header>);
}