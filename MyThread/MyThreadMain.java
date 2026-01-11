package MyThread;

public class MyThreadMain {

	public static void main(String[] args) {
		DepositsAndWithdrawals bank = new DepositsAndWithdrawals();
		Withdrawal p1 = new Withdrawal(bank);
		Withdrawal p2 = new Withdrawal(bank);
		Deposit c1 = new Deposit(bank);
		Deposit c2 = new Deposit(bank);

		Thread t1 = new Thread(p1);
		Thread t2 = new Thread(p2);
		Thread t3 = new Thread(c1);
		Thread t4 = new Thread(c2);

		t1.setName("Withdrawal-1");
		t2.setName("Withdrawal-2");
		t3.setName("Deposit-1");
		t4.setName("Deposit-2");

		t1.start();
		t2.start();
		t3.start();
		t4.start();

		for (int i = 0; i < 5; i++) {
			System.out.println("t1 :" + t1.getState());
			System.out.println("t2 :" + t2.getState());
			System.out.println("t3 :" + t3.getState());
			System.out.println("t4 :" + t4.getState());
		}

	}

}
