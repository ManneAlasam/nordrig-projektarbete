import Database from 'better-sqlite3';

// Delad databas-instans som återanvänds i hela applikationen,
// så att alla filer pratar med samma anslutning.
export const db = new Database('nordrig-server.db');
