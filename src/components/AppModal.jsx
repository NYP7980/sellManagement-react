import React, { useImperativeHandle, forwardRef, useState } from 'react';
import { Button, Modal } from 'antd';
const AppModal = forwardRef((props, childRef) => {
    const {
        title = "提示",      // 添加默认标题
        content,            // 内容文本
        onConfirm,          // 确认回调
        onCancel            // 取消回调
    } = props;

    // const { confirm } = Modal;
    const [isModalOpen, setIsModalOpen] = useState(false);
    useImperativeHandle(childRef, () => ({
        showModal: () => {
            setIsModalOpen(true);
        }
    }))
    const handleOk = () => {
        onConfirm?.();
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        onCancel?.();
        setIsModalOpen(false);
    };
    return (
        <>
            <Modal
                title={title}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                {props.children ? props.children : <p>{content}</p>}
            </Modal>
        </>
    );
});
export default AppModal;