import { db } from "../config/firebaseConfig";
import type { Request, Response } from 'express';
import { QueryDocumentSnapshot } from 'firebase-admin/firestore';
import type { Order } from '../types/types';


//OBTENER TODAS LAS ORDENES
export const getOders = async (req: Request, res: Response) => {
    try {
        const snapshot = await db.collection('orders').get();

        const orders = snapshot.docs.map((doc: QueryDocumentSnapshot) => ({
            id: doc.id,
            ...doc.data()
        }));

        res.json(orders);
    } catch (error) {
        console.error('Error al obtener categorías:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};



//AGREGAR UNA ORDEN
export const createOrder = async (req: Request, res: Response) => {

    try {
        const order = req.body as Partial<Order>;

        if (!order.userId || !order.items || !order.total) {
            return res.status(400).json({ error: 'Datos incompletos' });
        }

        const docReference = await db.collection('orders').add({ ...order, createdAt: new Date(), status: 'pending' })

        res.status(201).json({
            id: docReference.id,
            message: 'Order creada correctamente',
        });

    } catch (error) {
        res.status(500).json({ error: 'Error creando la order' });
    }
};



//ACTUALIZAR UN PLATO
export const orderUpdate = async (req: Request, res: Response) => {
    const { orderId }: any = req.params
    const updatedOrder = req.body;

    try {
        const orderReference = db.collection('orders')
            .doc(orderId)


        const doc = await orderReference.get();
        if (!doc.exists) {
            return res.status(404).json({ error: 'Orden no encontrado' });
        }


        await orderReference.update(updatedOrder);
        res.json({ error: 'Orden actualizado correctamente' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al actualizar la Orden' });
    }
};



//BORRAR UN PLATO
export const deleteOrder = async (req: Request, res: Response) => {
    const { orderId }:any = req.params

    try {
        const orderReference = db.collection('orders').doc(orderId)
        const doc = await orderReference.get();
        if (!doc.exists) {
            return res.status(404).json({ error: 'Orden no encontrada' })
        }

        await orderReference.delete()
        res.json({ error: 'Orden eliminada correctamente' })
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar la orden' })
    }
}

