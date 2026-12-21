import { Component, NgZone, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Network } from '@capacitor/network';
import { PluginListenerHandle } from '@capacitor/core';
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, doc, setDoc, deleteDoc, onSnapshot, Unsubscribe } from 'firebase/firestore';
import { firebaseConfig } from './firebase.config';

type Task = { id: string; title: string; dueDate: string; completed: boolean; pending: boolean };

@Component({ selector: 'app-root', standalone: true, imports: [CommonModule, FormsModule, IonicModule], templateUrl: './app.component.html', styleUrl: './app.component.css' })
export class AppComponent implements OnDestroy {
  private app = initializeApp(firebaseConfig);
  private auth = getAuth(this.app);
  private db = initializeFirestore(this.app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  private unsubscribeTasks?: Unsubscribe;
  private unsubscribeAuth: Unsubscribe;
  private zone = inject(NgZone);
  private networkListener?: PluginListenerHandle;
  private destroyed = false;
  user: User | null = null;
  loading = true; busy = false; offline = !navigator.onLine; error = ''; tasks: Task[] = [];
  screen: 'list' | 'form' = 'list'; email = ''; password = ''; title = ''; dueDate = ''; editing = '';
  private network = () => { this.zone.run(() => { this.offline = !navigator.onLine; }); };

  constructor() {
    void this.watchNetwork();
    this.unsubscribeAuth = onAuthStateChanged(this.auth, user => {
      this.unsubscribeTasks?.(); this.user = user; this.tasks = []; this.loading = false; this.screen = 'list';
      if (!user) return;
      this.loading = true;
      this.unsubscribeTasks = onSnapshot(collection(this.db, 'users', user.uid, 'tasks'), { includeMetadataChanges: true }, snapshot => {
        this.tasks = snapshot.docs.map(d => ({ id: d.id, ...d.data(), pending: d.metadata.hasPendingWrites } as Task)).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
        this.loading = false;
      }, () => { this.error = 'No se pudieron cargar las tareas. Comprueba la conexión y los permisos.'; this.loading = false; });
    }, () => { this.error = 'No se pudo comprobar la sesión.'; this.loading = false; });
  }
  private async watchNetwork() {
    try {
      const listener = await Network.addListener('networkStatusChange', status => {
        this.zone.run(() => { this.offline = !status.connected; });
      });
      if (this.destroyed) { await listener.remove(); return; }
      this.networkListener = listener;
      const status = await Network.getStatus();
      if (!this.destroyed) this.zone.run(() => { this.offline = !status.connected; });
    } catch { if (!this.destroyed) { this.network(); window.addEventListener('online', this.network); window.addEventListener('offline', this.network); } }
  }
  async login() {
    this.error = ''; if (!this.email.trim() || !this.password) { this.error = 'Introduce correo y contraseña.'; return; }
    this.busy = true;
    try { await signInWithEmailAndPassword(this.auth, this.email.trim(), this.password); this.password = ''; }
    catch { this.error = 'No se pudo iniciar sesión. Revisa tus credenciales y conexión.'; }
    finally { this.busy = false; }
  }
  async logout() { try { await signOut(this.auth); } catch { this.error = 'No se pudo cerrar sesión.'; } }
  open(task?: Task) { this.error = ''; this.editing = task?.id ?? ''; this.title = task?.title ?? ''; this.dueDate = task?.dueDate ?? ''; this.screen = 'form'; }
  save() {
    const title = this.title.trim();
    if (!title || title.length > 120 || !/^\d{4}-\d{2}-\d{2}$/.test(this.dueDate)) { this.error = 'Indica un título de 1 a 120 caracteres y una fecha válida.'; return; }
    if (!this.user) return;
    const ref = this.editing ? doc(this.db, 'users', this.user.uid, 'tasks', this.editing) : doc(collection(this.db, 'users', this.user.uid, 'tasks'));
    const completed = this.tasks.find(t => t.id === this.editing)?.completed ?? false;
    this.write(setDoc(ref, { title, dueDate: this.dueDate, completed, owner: this.user.uid }));
    this.screen = 'list'; this.error = '';
  }
  toggle(task: Task) { if (this.user) this.write(setDoc(doc(this.db, 'users', this.user.uid, 'tasks', task.id), { completed: !task.completed }, { merge: true })); }
  remove(task: Task) { if (this.user && confirm(`¿Eliminar la tarea «${task.title}»?`)) this.write(deleteDoc(doc(this.db, 'users', this.user.uid, 'tasks', task.id))); }
  private write(operation: Promise<void>) { operation.catch(() => { this.error = 'No se pudo sincronizar el cambio. Comprueba los permisos y vuelve a intentarlo.'; }); }
  ngOnDestroy() { this.destroyed = true; void this.networkListener?.remove(); this.unsubscribeAuth(); this.unsubscribeTasks?.(); window.removeEventListener('online', this.network); window.removeEventListener('offline', this.network); }
}
