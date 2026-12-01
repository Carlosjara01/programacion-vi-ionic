import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
    providedIn: 'root'
})
export class AlmacenamientoService {

    private inicializacion: Promise<Storage>;

    constructor(private storage: Storage) {
        this.inicializacion = this.storage.create();
    }

    async guardar(clave: string, valor: any): Promise<void> {
        const storage = await this.inicializacion;
        await storage.set(clave, valor);
    }

    async obtener(clave: string): Promise<any> {
        const storage = await this.inicializacion;
        return storage.get(clave);
    }

}